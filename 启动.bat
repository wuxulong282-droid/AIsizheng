@echo off
chcp 65001 >nul
set "ROOT_DIR=F:\北极星\AIsizheng"

echo ========================================
echo   青思伴学 AI思政公益平台
echo ========================================
echo.

:: 启动 AI 对话代理（后台运行，无窗口）
echo [1/2] 启动 AI 对话代理服务...
start /b "" node "%ROOT_DIR%\backend\proxy-server.js"

:: 启动通用后端（后台运行，无窗口）
echo [2/2] 启动通用后端服务...
start /b "" node "%ROOT_DIR%\backend\server.js"

:: 等待几秒后打开页面
ping -n 5 127.0.0.1 >nul
echo.
echo 前端页面: http://localhost:3001
echo AI 对话: http://localhost:3002
start http://localhost:3001

:: 保持批处理窗口不关闭（否则后台进程也会被终止）
echo.
echo 按任意键停止所有服务...
pause >nul

:: 停止后台进程（可选）
taskkill /f /im node.exe 2>nul
exit