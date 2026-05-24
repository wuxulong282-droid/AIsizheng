const fs = require('fs');

const dir = 'C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng\\frontend\\src\\pages\\';

const pages = [
  {
    file: 'ThoughtTeacher.js',
    placeholder: '输入思政问题，我来解答...',
    welcome: '同学你好！我是思政小老师 🤗 有什么思政问题想和我探讨吗？'
  },
  {
    file: 'RedTimeMachine.js',
    placeholder: '输入你想了解的红色历史...',
    welcome: '欢迎登上红色时光机 🚀 我是向导红宝，想听哪段历史故事？'
  },
  {
    file: 'TreeHole.js',
    placeholder: '说说你的心里话，我在这里听...',
    welcome: '你好，我是小暖 🌱 谢谢你愿意和我分享，想聊聊什么都可以 ~'
  },
  {
    file: 'EduWorkshop.js',
    placeholder: '输入你想设计的教案或方案...',
    welcome: '你好！我是益老师 🎓 需要帮你设计教案、活动方案还是实践报告？'
  }
];

pages.forEach(({ file, placeholder, welcome }) => {
  const path = dir + file;
  let content = fs.readFileSync(path, 'utf-8');

  // 替换 placeholder
  content = content.replace(
    /placeholder="[^"]*"/,
    'placeholder="' + placeholder + '"'
  );

  // 替换 welcomeMsg
  content = content.replace(
    /welcomeMsg="[^"]*"/,
    'welcomeMsg="' + welcome + '"'
  );

  fs.writeFileSync(path, content, 'utf-8');
  console.log('✅ ' + file);
});

console.log('\n全部更新完成！');
