const {execSync} = require('child_process');
const cwd = 'C:\\Users\\武旭龙\\.openclaw\\workspace\\AIsizheng';
execSync('git add -A', {cwd, timeout: 10000});
execSync('git commit -m "chore: move config files to root"', {cwd, timeout: 10000});
console.log('committed');
