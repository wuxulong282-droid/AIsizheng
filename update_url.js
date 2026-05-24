const fs = require('fs');

// 创建 .url 快捷方式
const urlContent = `[InternetShortcut]
URL=http://localhost:3002
IconIndex=0
IconFile=C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng\\frontend\\public\\favicon.ico
`;

fs.writeFileSync('C:\\Users\\武旭龙\\Desktop\\AI思政教育平台.url', urlContent, 'utf-8');
console.log('✅ .url 快捷方式已更新 -> http://localhost:3002');
