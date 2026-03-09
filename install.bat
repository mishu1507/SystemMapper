@echo off
echo Starting npm install...
call npm.cmd install
if %ERRORLEVEL% neq 0 (
  echo NPM Install failed!
  exit /b %ERRORLEVEL%
)
echo npm install completed.
