const fs = require('fs');

const files = {
  'ThoughtTeacher.js': {
    old: 'placeholder="',
    new: 'placeholder="输入思政问题，我来解答..."',
    welcome: 'welcomeMsg="同学你好！我是思政小老师 🤗 有什么思政问题想和我探讨吗？"'
  },
  'RedTimeMachine.js': {
    old: 'placeholder="',
    new: 'placeholder="输入你想了解的红色历史..."',
    welcome: 'welcomeMsg="欢迎登上红色时光机 🚀 我是向导红宝，想听哪段历史故事？"'
  },
  'TreeHole.js': {
    old: 'placeholder="',
    new: 'placeholder="说说你的心里话，我在这里听..."',
    welcome: 'welcomeMsg="你好，我是小暖 🌱 谢谢你愿意和我分享，想聊聊什么都可以 ~"'
  },
  'EduWorkshop.js': {
    old: 'placeholder="',
    new: 'placeholder="输入你想设计的教案或方案..."',
    welcome: 'welcomeMsg="你好！我是益老师 🎓 需要帮你设计教案、活动方案还是实践报告？"'
  }
};

const dir = 'C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng\\frontend\\src\\pages\\';

Object.entries(files).forEach(([filename, config]) => {
  const path = dir + filename;
  let content = fs.readFileSync(path, 'utf-8');

  // 替换 placeholder
  let idx = content.indexOf(config.old);
  if (idx !== -1) {
    const start = idx + config.old.length;
    const end = content.indexOf('"', start);
    const oldPlaceholder = content.substring(start, end);
    content = content.replace(
      `placeholder="${oldPlaceholder}"`,
      `placeholder="${config.new.replace(/^placeholder="/, '')}"`
    );
    console.log(`  ${filename}: placeholder 已更新`);
  }

  // 替换 welcomeMsg
  if (config.welcome) {
    idx = content.indexOf('welcomeMsg="');
    if (idx !== -1) {
      const start = idx + 'welcomeMsg="'.length;
      const end = content.indexOf('"', start);
      const oldWelcome = content.substring(start, end);
      const newWelcome = config.welcome.replace(/^welcomeMsg="/, '').replace(/"$/, '');
      content = content.replace(
        `welcomeMsg="${oldWelcome}"`,
        `welcomeMsg="${newWelcome}${compact ? '' : ''}"`
      );
      console.log(`  ${filename}: welcomeMsg 已更新`);
    }
  }

  fs.writeFileSync(path, content, 'utf-8');
});

console.log('\n所有文件 placeholder 和 welcomeMsg 已更新！');
