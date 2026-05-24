/**
 * 创建桌面快捷方式 + 图标转换
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const pngPath = 'C:\\Users\\武旭龙\\Desktop\\Gemini_Generated_Image_vdy4vivdy4vivdy4.png';
const icoPath = 'C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng\\frontend\\public\\favicon.ico';
const lnkPath = 'C:\\Users\\武旭龙\\Desktop\\AI思政教育平台.url';

// 生成 .url 文件（纯文本，不需要 com 组件）
const urlContent = `[InternetShortcut]
URL=http://localhost:3002
IconIndex=0
HotKey=0
IDList=
IconFile=${icoPath}
`;

fs.writeFileSync(lnkPath, urlContent, 'utf-8');
console.log(`✅ 快捷方式已创建: ${lnkPath}`);
console.log(`   目标: http://localhost:3002`);
console.log(`   提示: .url 文件的图标需要 Windows 资源管理器刷新后才能显示`);
console.log(`   如果图标不显示，手动右键 -> 属性 -> 更改图标 -> 浏览选 favicon.ico`);
