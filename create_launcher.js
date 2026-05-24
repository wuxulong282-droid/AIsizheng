const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = 'C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng';
const iconPath = 'C:\\Users\\武旭龙\\Desktop\\Gemini_Generated_Image_vdy4vivdy4vivdy4.png';
const batPath = 'C:\\Users\\武旭龙\\Desktop\\启动AI思政平台.bat';
const icoPath = path.join(rootDir, 'frontend', 'public', 'favicon.ico');

// ====== 1. 清理旧桌面文件 ======
['AI思政教育平台.url', 'AI思政教育平台.lnk', '青思伴学启动.bat', '青思伴学一键启动.bat'].forEach(f => {
  const p = `C:\\Users\\武旭龙\\Desktop\\${f}`;
  if (fs.existsSync(p)) {
    fs.unlinkSync(p);
    console.log('  已删除:', f);
  }
});

// ====== 2. 生成启动脚本（VBS - 无黑窗口） ======
const vbsContent = `' 启动AI思政平台 - VBS静默启动器
' 双击此文件，后台启动前后端 + 打开浏览器

Dim shell, port3001free
Set shell = CreateObject("WScript.Shell")

' 检查3001端口
port3001free = False
Dim objWMIService, colItems, objItem
On Error Resume Next
Set objWMIService = GetObject("winmgmts:\\\\.\\root\\cimv2")
Set colItems = objWMIService.ExecQuery("SELECT * FROM Win32_Process WHERE Name='node.exe' AND CommandLine LIKE '%3001%'")
If colItems.Count = 0 Then port3001free = True
On Error GoTo 0

' 启动后端（如果没在运行）
If port3001free Then
  shell.Run "cmd /c cd /d """ & rootDir & "\\backend"" && node server.js", 0, False
  WScript.Sleep 2000
End If

' 启动前端（如果没在运行）
Dim port3002free
port3002free = True
On Error Resume Next
Set colItems = objWMIService.ExecQuery("SELECT * FROM Win32_Process WHERE Name='node.exe' AND CommandLine LIKE '%3002%'")
If colItems.Count > 0 Then port3002free = False
On Error GoTo 0

If port3002free Then
  shell.Run "cmd /c set PORT=3002 && cd /d """ & rootDir & "\\frontend"" && npx react-scripts start", 0, False
  WScript.Sleep 5000
End If

' 打开浏览器
WScript.Sleep 2000
shell.Run "http://localhost:3002"

Set shell = Nothing
`;

// 写入 VBS（含绝对路径）
const vbsWithPath = vbsContent.replace(/rootDir/g, rootDir.replace(/\\/g, '\\\\'));
const vbsPath = path.join(rootDir, 'start_quiet.vbs');
fs.writeFileSync(vbsPath, vbsWithPath, 'utf-8');

// ====== 3. 生成 .bat 文件 ======
const batContent = `@echo off
title 启动AI思政平台
chcp 65001 >nul

:: 设置路径
set "ROOT_DIR=C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng"

echo ============================================
echo      启动AI思政平台 - 青思伴学
echo ============================================
echo.

:: 检查后端端口 3001
netstat -an | find ":3001 " >nul
if %errorlevel% equ 0 (
    echo [1/2] 后端服务已在运行
) else (
    echo [1/2] 启动后端服务...
    start /B node "%ROOT_DIR%\\backend\\server.js"
    echo  后端已启动
)

:: 检查前端端口 3002
netstat -an | find ":3002 " >nul
if %errorlevel% equ 0 (
    echo [2/2] 前端服务已在运行
) else (
    echo [2/2] 启动前端服务...
    timeout /t 2 /nobreak >nul
    set PORT=3002
    start "青思伴学前端" cmd /c "cd /d "%ROOT_DIR%\\frontend" && set PORT=3002 && npx react-scripts start"
    echo  前端已启动
)

:: 打开浏览器
echo.
echo 正在打开浏览器...
timeout /t 5 /nobreak >nul
start http://localhost:3002

echo.
echo ============================================
echo   ✅ 启动完成！
echo   前端: http://localhost:3002
echo   后端: http://localhost:3001
echo ============================================
echo 此窗口已可关闭。
timeout /t 3 /nobreak >nul
`;

fs.writeFileSync(batPath, batContent, 'utf-8');

// ====== 4. 生成无黑窗口版本的 VBS 启动器放在桌面 ======
const desktopVbs = `' 启动AI思政平台 - 双击此文件
Set shell = CreateObject("WScript.Shell")
shell.Run "${batPath}", 0, False
Set shell = Nothing
`;

const desktopVbsPath = 'C:\\Users\\武旭龙\\Desktop\\启动AI思政平台.vbs';
fs.writeFileSync(desktopVbsPath, desktopVbs, 'utf-8');

console.log('');
console.log('✅ 全部完成！');
console.log('');
console.log('桌面文件清单：');
console.log('  ① 启动AI思政平台.bat   - 双击启动（有窗口显示进度）');
console.log('  ② 启动AI思政平台.vbs   - 双击静默启动（无窗口）');
console.log('');
console.log('推荐使用：双击 启动AI思政平台.bat');
console.log('无论服务是否在运行，都会自动检测 + 启动 + 打开浏览器。');
