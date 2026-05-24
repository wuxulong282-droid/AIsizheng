const fs = require('fs');
const path = require('path');

// ========== 配置 ==========
const pngPath = 'C:\\Users\\武旭龙\\Desktop\\Gemini_Generated_Image_vdy4vivdy4vivdy4.png';
const icoPath = 'C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng\\frontend\\public\\favicon.ico';
const lnkPath = 'C:\\Users\\武旭龙\\Desktop\\AI思政教育平台.lnk';

// ========== 1. PNG 转 ICO ==========
console.log('🔄 正在转换 PNG → ICO ...');

// 读取 PNG 文件
const pngBuffer = fs.readFileSync(pngPath);

// 生成 64x64 的 ICO（PNG 格式内嵌）
function createIco(pngData, size = 64) {
  // ICO 文件头: 6 bytes
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);     // reserved
  header.writeUInt16LE(1, 2);     // type = 1 (ICO)
  header.writeUInt16LE(1, 4);     // count = 1

  // 目录项: 16 bytes
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size === 256 ? 0 : size, 0);  // width
  entry.writeUInt8(size === 256 ? 0 : size, 1);  // height
  entry.writeUInt8(0, 2);                         // colors
  entry.writeUInt8(0, 3);                         // reserved
  entry.writeUInt16LE(1, 4);                      // planes
  entry.writeUInt16LE(32, 6);                     // bpp
  entry.writeUInt32LE(pngData.length, 8);         // size
  entry.writeUInt32LE(22, 12);                    // offset (6 + 16 = 22)

  return Buffer.concat([header, entry, pngData]);
}

const icoBuffer = createIco(pngBuffer);
fs.writeFileSync(icoPath, icoBuffer);
console.log(`✅ ICO 已生成: ${icoPath} (${icoBuffer.length} bytes)`);

// ========== 2. 创建 .lnk 快捷方式（用 PowerShell） ==========
console.log('🔄 创建桌面快捷方式...');

const psScript = `
$wshell = New-Object -ComObject WScript.Shell
$sc = $wshell.CreateShortcut("${lnkPath}")
$sc.TargetPath = "http://localhost:3002"
$sc.IconLocation = "${icoPath}, 0"
$sc.Description = "青思伴学 AI思政公益平台"
$sc.Save()
Write-Host "LNK_CREATED"
`;

const { execSync } = require('child_process');
const result = execSync(
  `powershell -NoProfile -NonInteractive -Command "${psScript.replace(/"/g, '\\"').replace(/\n/g, '; ')}"`,
  { encoding: 'utf-8', timeout: 10000 }
);

if (result.includes('LNK_CREATED')) {
  console.log(`✅ 快捷方式已创建: ${lnkPath}`);
  console.log('   目标: http://localhost:3002');
  console.log('   图标: favicon.ico');
} else {
  console.log('❌ 创建失败:', result);
}

// ========== 3. 清理旧的 .url 文件 ==========
const urlPath = 'C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng\\AI思政教育平台.url';
if (fs.existsSync(urlPath)) {
  fs.unlinkSync(urlPath);
  console.log('🗑️  已清理旧的 .url 文件');
}

console.log('');
console.log('🎉 完成！刷新桌面即可看到新图标。');
