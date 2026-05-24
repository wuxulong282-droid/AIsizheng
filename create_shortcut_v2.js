// 创建真正的 .lnk 快捷方式（用 powershell 执行）
const { execSync } = require('child_process');

const psScript = `
$wshell = New-Object -ComObject WScript.Shell
$sc = $wshell.CreateShortcut("C:\\Users\\武旭龙\\Desktop\\AI思政教育平台.lnk")
$sc.TargetPath = "http://localhost:3002"
$sc.IconLocation = "C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng\\frontend\\public\\favicon.ico,0"
$sc.Description = "QingSiBanXue AI Platform"
$sc.Save()
Write-Host "OK"
`;

try {
  execSync(`powershell -Command "${psScript.replace(/"/g, '\\"')}"`, { encoding: 'utf-8' });
  console.log('✅ 快捷方式已创建: C:\\Users\\武旭龙\\Desktop\\AI思政教育平台.lnk');
  console.log('   目标: http://localhost:3002');
} catch (e) {
  console.error('快捷方式创建失败:', e.message);
  console.log('请手动创建：');
  console.log('  1. 右键桌面 -> 新建 -> 快捷方式');
  console.log('  2. 位置填: http://localhost:3002');
  console.log('  3. 名称填: AI思政教育平台');
  console.log('  4. 右键 -> 属性 -> 更改图标 -> 浏览选 favicon.ico');
}
