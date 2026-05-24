const fs = require('fs');

const urlPath = 'C:\\Users\\武旭龙\\Desktop\\AI思政教育平台.url';

const content = `[InternetShortcut]
URL=http://localhost:3002
IconIndex=0
IconFile=C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng\\frontend\\public\\favicon.ico
`;

fs.writeFileSync(urlPath, content, 'utf-8');
console.log('✅ 快捷方式已创建:', urlPath);
console.log('   目标: http://localhost:3002');
console.log('   双击即可打开浏览器');
