/**
 * 青思伴学 AI思政公益平台 — 通用后端服务
 *
 * 极致稳定版 v3.0
 *
 * 与国防教育平台风格一致：
 *   - 纯原生 http 模块（零额外依赖）
 *   - serve 前端静态文件
 *   - API 路由：/api/stats, /api/health
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3001;
const BUILD_DIR = path.resolve(__dirname, '../frontend/build');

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
};

// ========== 模拟统计数据 ==========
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

// ========== 工具函数：发送文件 ==========
function sendFile(res, filePath) {
  try {
    const data = fs.readFileSync(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const ct = MIME[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': ct, 'Content-Length': data.length });
    res.end(data);
  } catch (_) {
    res.writeHead(404);
    res.end('404');
  }
}

// ========== 创建服务器 ==========
http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const url = req.url.split('?')[0].split('#')[0];

  // ====== API 路由 ======
  if (url === '/api/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      name: '青思伴学通用后端',
      version: '3.0.0',
      proxy_port: 3002,
    }));
    return;
  }

  if (url === '/api/stats' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(mockStats));
    return;
  }

  if (url.startsWith('/api/')) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: '接口不存在' }));
    return;
  }

  // ====== 前端静态文件 ======
  let filePath = url === '/' ? '/index.html' : url;
  filePath = path.join(BUILD_DIR, filePath);
  sendFile(res, filePath);

}).listen(PORT, () => {
  console.log('===============================');
  console.log('  青思伴学 AI思政公益平台');
  console.log('  通用后端 v3.0');
  console.log(`  端口: ${PORT}`);
  console.log(`  前端: http://localhost:${PORT}`);
  console.log(`  对话代理: http://localhost:3002`);
  console.log('===============================');
});
