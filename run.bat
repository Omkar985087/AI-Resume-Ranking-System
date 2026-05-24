@echo off
echo ===================================================
echo   AI-Driven Resume Ranking System Orchestrator
echo ===================================================
echo.

:: Check virtual environment
if not exist "venv\python.exe" (
    echo [ERROR] Virtual environment 'venv' not found.
    echo Please make sure you are running this from the project root containing the 'venv' directory.
    pause
    exit /b 1
)

:: Install backend dependencies
echo [SYSTEM] Verifying and installing backend dependencies...
venv\python.exe -m pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo [WARNING] Dependency installation encountered issues, proceeding anyway...
)

:: Boot Flask backend in a separate window
echo [SYSTEM] Starting Flask backend API (Port 5000)...
start "ResuMatch AI - Flask Backend API" cmd /k "cd backend && ..\venv\python.exe app.py"

:: Check frontend dependencies
if not exist "frontend\node_modules" (
    echo [SYSTEM] Installing frontend dependencies (this might take a minute)...
    cd frontend && npm.cmd install && cd ..
)

:: Boot React frontend in a separate window
echo [SYSTEM] Starting React Frontend (Port 5173)...
start "ResuMatch AI - React Dev Server" cmd /k "cd frontend && npm.cmd run dev"

echo.
echo ===================================================
echo [SUCCESS] Both servers are starting up!
echo   - Backend API: http://127.0.0.1:5000
echo   - Frontend UI: http://localhost:5173
echo.
echo Check the newly opened windows for application logs.
echo ===================================================
pause
