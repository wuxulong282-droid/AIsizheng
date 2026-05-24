const fs = require('fs');

const batContent = `@echo off
chcp 65001 >nul
set "ROOT_DIR=C:\\Users\\FUXULON~1\\.openclaw\\workspace\\AIsizheng"
set "API_KEY=sk-4bf85931bb684373ba8c36bd71b7f255"

netstat -an | find "LISTENING" | find ":3002 " >nul
if %errorlevel% neq 0 (
    start /min "" cmd /c "set PORT=3002 && cd /d "%ROOT_DIR%\\frontend" && npx react-scripts start"
)

netstat -an | find "LISTENING" | find ":3001 " >nul
if %errorlevel% neq 0 (
    start /min "" cmd /c "set DEEPSEEK_API_KEY=%API_KEY% && node "%ROOT_DIR%\\backend\\server.js""
)

ping -n 5 127.0.0.1 >nul
start http://localhost:3002
exit
`;

const p = 'C:\\Users\\武旭龙\\Desktop\\启动AI思政平台.bat';
fs.writeFileSync(p, batContent, 'utf-8');
console.log('bat 已更新');
