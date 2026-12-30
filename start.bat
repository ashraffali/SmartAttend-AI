@echo off
setlocal

if not exist "node_modules" (
  echo Frontend dependencies are missing. Running setup.bat first...
  call setup.bat
  if errorlevel 1 exit /b 1
)

if not exist "backend\.venv\Scripts\python.exe" (
  echo Backend environment is missing. Running setup.bat first...
  call setup.bat
  if errorlevel 1 exit /b 1
)

echo Starting FastAPI on http://localhost:8000
start "SmartAttend API" cmd /k "cd /d ""%~dp0backend"" && .venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000"

echo Starting React on http://localhost:5173
start "SmartAttend Frontend" cmd /k "cd /d ""%~dp0"" && npm run dev"

timeout /t 3 /nobreak >nul
start "" "http://localhost:5173"
exit /b 0
