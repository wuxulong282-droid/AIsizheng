@echo off
chcp 65001 >nul

set "ROOT_DIR=C:\Users\武旭龙\.openclaw\workspace\AIsizheng"

echo ========================================
echo   青思伴学 AI思政公益平台
echo ========================================
echo.

:: ---- 1. AI 对话代理（端口 3002） ----
netstat -an | findstr /C:":3002 " >nul 2>nul
if %errorlevel% neq 0 (
    echo [1/2] 启动 AI 对话代理服务（端口 3002）...
    start "AI-Proxy" /min "" node "%ROOT_DIR%\backend\proxy-server.js"
    timeout /t 2 /nobreak >nul
) else (
    echo [1/2] AI 对话代理服务已在运行（端口 3002）
)

:: ---- 2. 通用后端 + 前端页面（端口 3001） ----
netstat -an | findstr /C:":3001 " >nul 2>nul
if %errorlevel% neq 0 (
    echo [2/2] 启动通用后端服务（端口 3001）...
    start "Backend" /min "" node "%ROOT_DIR%\backend\server.js"
    timeout /t 2 /nobreak >nul
) else (
    echo [2/2] 通用后端服务已在运行（端口 3001）
)

:: ---- 打开页面 ----
echo.
echo 等待服务启动...
timeout /t 3 /nobreak >nul
echo.
echo ----------------------------------------
echo   前端页面:   http://localhost:3001
echo   AI 对话:   http://localhost:3002
echo ----------------------------------------
start http://localhost:3001
exit
