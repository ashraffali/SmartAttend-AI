from pathlib import Path
from urllib.request import urlretrieve

MODELS = {
    "face_detection_yunet_2023mar.onnx":
        "https://github.com/opencv/opencv_zoo/raw/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx",
    "face_recognition_sface_2021dec.onnx":
        "https://github.com/opencv/opencv_zoo/raw/main/models/face_recognition_sface/face_recognition_sface_2021dec.onnx",
}

def main():
    output = Path(__file__).resolve().parents[1] / "models"
    output.mkdir(parents=True, exist_ok=True)
    for name, url in MODELS.items():
        target = output / name
        if target.exists():
            print(f"Already downloaded: {name}")
            continue
        print(f"Downloading {name}...")
        urlretrieve(url, target)
    print("Models are ready.")

if __name__ == "__main__":
    main()
