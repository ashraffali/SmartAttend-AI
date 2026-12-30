from pathlib import Path
import base64
import os
from typing import Optional

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
MODEL_DIR = Path(os.getenv("MODEL_DIR", str(ROOT / "models")))
YUNET_PATH = MODEL_DIR / "face_detection_yunet_2023mar.onnx"
SFACE_PATH = MODEL_DIR / "face_recognition_sface_2021dec.onnx"
RECOGNITION_THRESHOLD = 0.363


def decode_image(data_url: str) -> Optional[np.ndarray]:
    try:
        if "," in data_url:
            data_url = data_url.split(",", 1)[1]
        encoded = base64.b64decode(data_url)
        array = np.frombuffer(encoded, np.uint8)
        return cv2.imdecode(array, cv2.IMREAD_COLOR)
    except Exception:
        return None


class FaceService:
    def __init__(self) -> None:
        self.detector = None
        self.recognizer = None
        if YUNET_PATH.exists():
            self.detector = cv2.FaceDetectorYN.create(str(YUNET_PATH), "", (320, 320), 0.6, 0.3, 5000)
        if SFACE_PATH.exists():
            self.recognizer = cv2.FaceRecognizerSF.create(str(SFACE_PATH), "")

    def is_ready(self) -> bool:
        return self.detector is not None and self.recognizer is not None

    def detect_and_embed(self, image: np.ndarray) -> Optional[np.ndarray]:
        if not self.is_ready():
            return None

        height, width = image.shape[:2]
        self.detector.setInputSize((width, height))
        _, faces = self.detector.detect(image)
        if faces is None or len(faces) == 0:
            return None

        face = max(faces, key=lambda item: item[2] * item[3])
        if face[4] < 0.75:
            return None

        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        x, y, w, h = [int(value) for value in face[:4]]
        face_crop = gray[max(0, y):y + h, max(0, x):x + w]
        if face_crop.size == 0:
            return None

        if cv2.Laplacian(face_crop, cv2.CV_64F).var() < 35:
            return None

        aligned = self.recognizer.alignCrop(image, face)
        return self.recognizer.feature(aligned).flatten()

    def match(self, embedding: np.ndarray, stored_embedding: list[float]) -> bool:
        stored = np.asarray(stored_embedding, dtype=np.float32)
        score = self.recognizer.match(embedding, stored, cv2.FaceRecognizerSF_FR_COSINE)
        return score >= RECOGNITION_THRESHOLD
