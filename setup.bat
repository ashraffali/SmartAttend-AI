@echo off
setlocal

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required. Install Node.js LTS from https://nodejs.org/
  exit /b 1
)

where py >nul 2>nul
if errorlevel 1 (
  echo Python 3.10 or newer is required. Install Python from https://www.python.org/
  exit /b 1
)

echo Installing frontend dependencies...
call npm install
if errorlevel 1 exit /b 1

echo Creating Python environment...
if not exist "backend\.venv" (
  py -3 -m venv backend\.venv
)
if errorlevel 1 exit /b 1

echo Installing backend dependencies...
call backend\.venv\Scripts\python.exe -m pip install --upgrade pip
call backend\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
if errorlevel 1 exit /b 1

if not exist "backend\.env" (
  copy "backend\.env.example" "backend\.env" >nul
  echo Created backend\.env. Update MONGODB_URI and JWT_SECRET before production use.
)

echo Setup complete.
echo Run start.bat to launch SmartAttend AI.
exit /b 0
