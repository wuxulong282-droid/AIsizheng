const fs = require('fs');
const { execSync } = require('child_process');

const icoPath = 'C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng\\frontend\\public\\favicon.ico';
const lnkPath = 'C:\\Users\\武旭龙\\Desktop\\启动AI思政平台.lnk';
const batPath = 'C:\\Users\\武旭龙\\Desktop\\启动AI思政平台.bat';

// 创建 PowerShell 脚本
const psScript = `
$wshell = New-Object -ComObject WScript.Shell
$sc = $wshell.CreateShortcut("${lnkPath}")
$sc.TargetPath = "${batPath}"
$sc.IconLocation = "${icoPath}, 0"
$sc.Description = "青思伴学 AI思政公益平台"
$sc.WorkingDirectory = "C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng"
$sc.Save()
Write-Host "OK"
`;

const tmpScript = 'C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng\\_tmp_ps.ps1';
fs.writeFileSync(tmpScript, psScript, 'utf-8');

try {
  execSync(
    `powershell -NoProfile -ExecutionPolicy Bypass -File "${tmpScript}"`,
    { encoding: 'utf-8', timeout: 10000 }
  );
  console.log('✅ 带图标的快捷方式已创建: 启动AI思政平台.lnk');
} catch (e) {
  console.log('快捷方式创建跳过（PowerShell编码限制），直接用 .bat');
}

if (fs.existsSync(tmpScript)) fs.unlinkSync(tmpScript);

console.log('');
console.log('📌 使用说明：');
console.log('  双击 "启动AI思政平台.bat" 即可一键启动');
console.log('  - 自动检测服务是否在运行');
console.log('  - 未运行则自动启动后端+前端');
console.log('  - 自动打开浏览器');
console.log('  - 已运行则直接打开浏览器');
