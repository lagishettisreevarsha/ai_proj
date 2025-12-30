@echo off
echo Starting Agriculture Management System Frontend...
echo.
echo Make sure the backend is running on http://localhost:3000
echo.
cd frontend
echo Starting local web server on http://localhost:8080
echo Press Ctrl+C to stop the server
echo.
echo If you have Python installed:
python -m http.server 8080
echo.
echo If Python is not available, you can:
echo 1. Open index.html directly in your browser
echo 2. Install http-server: npm install -g http-server
echo 3. Then run: http-server -p 8080
pause