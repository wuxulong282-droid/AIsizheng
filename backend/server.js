/**
 * 青思伴学 AI思政公益平台 — 通用后端服务（带数据库，统一使用 better-sqlite3）
 * 完整版 v4.0
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const PORT = 3001;
const BUILD_DIR = path.resolve(__dirname, '../frontend/build');
const USERS_DB_PATH = path.resolve(__dirname, 'users.db');
const COURSES_DB_PATH = path.resolve(__dirname, 'courses.db');
const VIDEO_DIR = path.resolve(__dirname, '../frontend/build/video');

// ========== 初始化用户数据库 ==========
let usersDb;
try {
  usersDb = new Database(USERS_DB_PATH);
  usersDb.exec(`
    CREATE TABLE IF NOT EXISTS users (
                                       id INTEGER PRIMARY KEY AUTOINCREMENT,
                                       username TEXT UNIQUE NOT NULL,
                                       password TEXT NOT NULL,
                                       role TEXT DEFAULT 'user',
                                       created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  // 预置管理员账号
  const adminExists = usersDb.prepare("SELECT id FROM users WHERE username = 'admin'").get();
  if (!adminExists) {
    usersDb.prepare("INSERT INTO users (username, password, role) VALUES (?, ?, ?)").run('admin', 'admin123', 'admin');
    console.log('✅ 管理员账号已创建 (admin / admin123)');
  }
  console.log('✅ 用户数据库初始化成功');
} catch (err) {
  console.error('❌ 用户数据库初始化失败:', err.message);
  process.exit(1);
}

// ========== 初始化课程数据库 ==========
let coursesDb;
try {
  coursesDb = new Database(COURSES_DB_PATH);
  // 使用 AUTOINCREMENT 主键，方便后续插入新课程
  coursesDb.exec(`
    CREATE TABLE IF NOT EXISTS courses (
                                         id INTEGER PRIMARY KEY AUTOINCREMENT,
                                         icon TEXT NOT NULL DEFAULT '📺',
                                         title TEXT NOT NULL,
                                         desc TEXT DEFAULT '',
                                         views INTEGER DEFAULT 0,
                                         heat INTEGER DEFAULT 0,
                                         level INTEGER DEFAULT 0,
                                         video_url TEXT DEFAULT ''
    )
  `);

  // 检查是否有初始数据，如果没有则插入种子数据
  const rowCount = coursesDb.prepare("SELECT COUNT(*) as cnt FROM courses").get();
  if (rowCount.cnt === 0) {
    const seedData = [
      // --- 小学启蒙 (level: 0) ---
      { id: 1, title: '爱国主义启蒙', views: 23000, heat: 78, level: 0, icon: '🇨🇳', desc: '认识国旗国歌，培养爱国情感' },
      { id: 2, title: '文明礼貌我知道', views: 18000, heat: 65, level: 0, icon: '🤝', desc: '学习日常礼仪和文明行为规范' },
      { id: 3, title: '我们的大中国', views: 15000, heat: 82, level: 0, icon: '🌍', desc: '了解祖国的地理和民族文化' },
      { id: 4, title: '英雄故事会', views: 21000, heat: 91, level: 0, icon: '⭐', desc: '学习革命小英雄的感人事迹' },

      // --- 初中认知 (level: 1) ---
      { id: 5, title: '社会主义核心价值观', views: 32000, heat: 60, level: 1, icon: '📜', desc: '理解12个关键词的深刻内涵' },
      { id: 6, title: '道德与法治基础', views: 28000, heat: 55, level: 1, icon: '⚖️', desc: '树立法治意识，做守法公民' },
      { id: 7, title: '人生价值观探索', views: 25000, heat: 45, level: 1, icon: '🧭', desc: '思考人生意义，树立正确价值观' },
      { id: 8, title: '国家安全教育', views: 20000, heat: 70, level: 1, icon: '🛡️', desc: '了解国家安全，增强防范意识' },

      // --- 高中思辨 (level: 2) ---
      { id: 9, title: '中国式现代化', views: 41000, heat: 42, level: 2, icon: '🏛️', desc: '深入理解中国式现代化的内涵' },
      { id: 10, title: '国际视野与大国外交', views: 35000, heat: 38, level: 2, icon: '🌐', desc: '分析国际形势，理解外交政策' },
      { id: 11, title: '哲学与人生', views: 38000, heat: 35, level: 2, icon: '🧬', desc: '运用马克思主义哲学分析问题' },
      { id: 12, title: '共同富裕理论与实践', views: 32000, heat: 28, level: 2, icon: '📊', desc: '理解共同富裕的深刻含义' },

      // --- 大学理论 (level: 3) ---
      { id: 13, title: '马克思主义基本原理', views: 56000, heat: 25, level: 3, icon: '📖', desc: '系统学习马克思主义哲学、政经' },
      { id: 14, title: '新时代中国特色社会主义', views: 52000, heat: 20, level: 3, icon: '✍️', desc: '深入学习习近平新时代思想' },
      { id: 15, title: '改革开放史', views: 48000, heat: 30, level: 3, icon: '🏗️', desc: '回顾改革开放伟大历程' },
      { id: 16, title: '青年理想信念教育', views: 45000, heat: 15, level: 3, icon: '🎯', desc: '坚定理想信念，担当时代责任' },
    ];

    const insertStmt = coursesDb.prepare(
        'INSERT INTO courses (id, icon, title, desc, views, heat, level) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    const insertMany = coursesDb.transaction((items) => {
      for (const item of items) {
        insertStmt.run(item.id, item.icon, item.title, item.desc, item.views, item.heat, item.level);
      }
    });
    insertMany(seedData);
    console.log('✅ 课程数据库初始化完成，已插入 16 门课程');
  }
} catch (err) {
  console.error('❌ 课程数据库初始化失败:', err.message);
  process.exit(1);
}

// ========== MIME 类型映射 ==========
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.mp4': 'video/mp4',
};

// ========== 模拟统计数据（保持不变） ==========
const mockStats = {
  userCount: 1247,
  aiServices: 18632,
  courseCount: 186,
  redResources: 143,
  emotionalAlerts: 67,
  aiLessonPlans: 328,
  volunteerHours: 3816,
  partnerSchools: 36,
  coverageProvinces: 12,
  volunteerTeachers: 268,
  publicCourses: 156,
};

// ========== 工具函数：发送文件（支持视频拖拽） ==========
function sendFile(req, res, filePath) {
  try {
    const stat = fs.statSync(filePath);
    const fileSize = stat.size;
    const range = req.headers.range;

    if (range) {
      // 解析 Range 头部，例如 "bytes=0-"
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
      const chunksize = (end - start) + 1;

      // 创建可读流，只读取请求的范围
      const stream = fs.createReadStream(filePath, { start, end });

      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunksize,
        'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
      });
      stream.pipe(res);
    } else {
      // 没有 Range 请求，返回完整文件
      const data = fs.readFileSync(filePath);
      const ext = path.extname(filePath).toLowerCase();
      const ct = MIME[ext] || 'application/octet-stream';
      res.writeHead(200, {
        'Content-Type': ct,
        'Content-Length': data.length,
        'Accept-Ranges': 'bytes',
      });
      res.end(data);
    }
  } catch (_) {
    res.writeHead(404);
    res.end('404');
  }
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        resolve(JSON.parse(body));
      } catch (e) {
        reject(new Error('Invalid JSON'));
      }
    });
  });
}

// ========== 创建服务器 ==========
http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = req.url.split('?')[0].split('#')[0];
  const method = req.method;

  // ====== API 路由 ======

  // 健康检查
  if (url === '/api/health' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      name: '青思伴学通用后端',
      version: '4.0.0',
      proxy_port: 3002,
    }));
    return;
  }

  // 统计数据
  if (url === '/api/stats' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(mockStats));
    return;
  }

  // 用户注册
  if (url === '/api/register' && method === 'POST') {
    try {
      const { username, password } = await parseBody(req);
      if (!username || !password) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: '用户名和密码不能为空' }));
        return;
      }
      if (password.length < 3) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: '密码至少3位' }));
        return;
      }
      const existing = usersDb.prepare('SELECT id FROM users WHERE username = ?').get(username);
      if (existing) {
        res.writeHead(409, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: '用户名已存在' }));
        return;
      }
      usersDb.prepare('INSERT INTO users (username, password, role) VALUES (?, ?, ?)').run(username, password, 'user');
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, message: '注册成功' }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: '服务器错误' }));
    }
    return;
  }

  // 用户登录
  if (url === '/api/login' && method === 'POST') {
    try {
      const { username, password } = await parseBody(req);
      if (!username || !password) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: '用户名和密码不能为空' }));
        return;
      }
      const user = usersDb.prepare('SELECT id, username, role FROM users WHERE username = ? AND password = ?').get(username, password);
      if (user) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, message: '登录成功', username: user.username, role: user.role }));
      } else {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: '用户名或密码错误' }));
      }
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: '服务器错误' }));
    }
    return;
  }

  // 修改密码
  if (url === '/api/change-password' && method === 'POST') {
    try {
      const { username, oldPassword, newPassword } = await parseBody(req);
      if (!username || !oldPassword || !newPassword) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: '参数不完整' }));
        return;
      }
      const user = usersDb.prepare('SELECT id FROM users WHERE username = ? AND password = ?').get(username, oldPassword);
      if (!user) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: '旧密码错误' }));
        return;
      }
      usersDb.prepare('UPDATE users SET password = ? WHERE username = ?').run(newPassword, username);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, message: '密码修改成功' }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: '服务器错误' }));
    }
    return;
  }

  // 管理员获取用户列表
  if (url.startsWith('/api/admin/users') && method === 'GET') {
    try {
      const query = new URLSearchParams(req.url.split('?')[1] || '');
      const adminUsername = query.get('username');
      const adminPassword = query.get('password');

      if (!adminUsername || !adminPassword) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: '需要管理员凭证' }));
        return;
      }

      const admin = usersDb.prepare('SELECT role FROM users WHERE username = ? AND password = ?').get(adminUsername, adminPassword);
      if (!admin || admin.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: '无权限' }));
        return;
      }

      const users = usersDb.prepare('SELECT id, username, password, role, created_at FROM users').all();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, users }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: '服务器错误' }));
    }
    return;
  }

  // ====== 课程相关 API ======

  // 获取所有课程
  if (url === '/api/courses' && method === 'GET') {
    try {
      const courses = coursesDb.prepare('SELECT * FROM courses ORDER BY level, id').all();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(courses));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: '获取课程失败' }));
    }
    return;
  }

  // 获取单个课程详情
  if (method === 'GET' && /^\/api\/courses\/(\d+)$/.test(url)) {
    const id = parseInt(url.match(/^\/api\/courses\/(\d+)$/)[1], 10);
    try {
      const course = coursesDb.prepare('SELECT * FROM courses WHERE id = ?').get(id);
      if (course) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(course));
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: '课程不存在' }));
      }
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: '服务器错误' }));
    }
    return;
  }

  // 新增课程（POST /api/courses）
  if (url === '/api/courses' && method === 'POST') {
    try {
      const { icon, title, desc, level, video_url } = await parseBody(req);
      if (!title) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: '标题不能为空' }));
        return;
      }
      // 自动计算下一个 ID（因为主键自增，也可以不指定 id，让数据库自动分配）
      const maxId = coursesDb.prepare('SELECT MAX(id) as maxId FROM courses').get().maxId || 0;
      const newId = maxId + 1;
      coursesDb.prepare(
          'INSERT INTO courses (id, icon, title, desc, views, heat, level, video_url) VALUES (?, ?, ?, ?, 0, 0, ?, ?)'
      ).run(newId, icon || '📺', title, desc || '', level || 0, video_url || '');
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, id: newId, message: '课程添加成功' }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: '服务器错误' }));
    }
    return;
  }

  // 更新播放量（点击播放时调用）
  if (method === 'POST' && /^\/api\/courses\/(\d+)\/view$/.test(url)) {
    const id = parseInt(url.match(/^\/api\/courses\/(\d+)\/view$/)[1], 10);
    try {
      const result = coursesDb.prepare(
          'UPDATE courses SET views = views + 1, heat = heat + 1 + ABS(RANDOM()) % 5 WHERE id = ?'
      ).run(id);
      if (result.changes === 0) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: '课程不存在' }));
      } else {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true }));
      }
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: '服务器错误' }));
    }
    return;
  }

  // ====== 其他 API 路由 ======
  if (url.startsWith('/api/')) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: '接口不存在' }));
    return;
  }

  // ====== 前端静态文件 ======
  let filePath;
// 判断是否是视频请求（以 /video/ 开头）
  if (url.startsWith('/video/')) {
    // 直接拼接 BUILD_DIR + url，例如 /video/13.mp4 -> build/video/13.mp4
    filePath = path.join(BUILD_DIR, url);
  } else {
    // 原有逻辑
    filePath = url === '/' ? '/index.html' : url;
    filePath = path.join(BUILD_DIR, filePath);
  }
  sendFile(req, res, filePath);

}).listen(PORT, () => {
  console.log('===============================');
  console.log('  青思伴学 AI思政公益平台');
  console.log('  通用后端 v4.0（带数据库）');
  console.log(`  端口: ${PORT}`);
  console.log(`  前端: http://localhost:${PORT}`);
  console.log(`  对话代理: http://localhost:3002`);
  console.log('===============================');
});