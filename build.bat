@echo off
echo Starting npm run build...
call npm.cmd run build
if %ERRORLEVEL% neq 0 (
  echo Build failed!
  exit /b %ERRORLEVEL%
)
echo Build completed successfully.
