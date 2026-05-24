const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const icoPath = 'C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng\\frontend\\public\\favicon.ico';
const lnkPath = 'C:\\Users\\武旭龙\\Desktop\\AI思政教育平台.lnk';

// 用编码后的脚本执行，避免中文问题
const script = `
$s = New-Object -ComObject WScript.Shell
$c = $s.CreateShortcut('C:\\Users\\武旭龙\\Desktop\\AI思政教育平台.lnk')
$c.TargetPath = 'http://localhost:3002'
$c.IconLocation = 'C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng\\frontend\\public\\favicon.ico, 0'
$c.Description = 'QingSiBanXue AI Platform'
$c.Save()
Write-Host 'OK'
`;

// 写入临时脚本
const tmpScript = path.join(__dirname, '_tmp_lnk.ps1');
fs.writeFileSync(tmpScript, script, 'utf-8');

try {
  const result = execSync(
    `powershell -NoProfile -ExecutionPolicy Bypass -File "${tmpScript}"`,
    { encoding: 'utf-8', timeout: 10000 }
  );
  console.log('✅ 快捷方式已更新:', lnkPath);
  console.log('   目标: http://localhost:3002');
  console.log('   图标:', icoPath);
} catch (e) {
  console.error('❌ 更新失败:', e.message);
} finally {
  if (fs.existsSync(tmpScript)) fs.unlinkSync(tmpScript);
}
