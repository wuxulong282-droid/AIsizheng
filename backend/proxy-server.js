/**
 * 青思伴学 AI思政公益平台 — DeepSeek 代理服务
 *
 * 极致稳定版 v3.0
 *
 * 与国防教育平台的实现模式完全一致：
 *   - 原生 https.request（零额外依赖）
 *   - stream: false（非流式，短连接）
 *   - 30 秒超时
 *   - 请求失败降级到模拟回复，绝不崩溃
 *   - 透传 DeepSeek 标准 OpenAI JSON 格式
 */

const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// ========== 读取 .env ==========
const envPath = path.resolve(__dirname, '.env');
try {
  const lines = fs.readFileSync(envPath, 'utf-8').split('\n');
  for (const line of lines) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const idx = t.indexOf('=');
    if (idx === -1) continue;
    process.env[t.slice(0, idx).trim()] = t.slice(idx + 1).trim();
  }
} catch (_) {}

const API_KEY = process.env.DEEPSEEK_API_KEY || '';
const PORT = 3002;

// ========== Prompt 配置 ==========
const PROMPT_CONFIG = {
  teacher: {
    name: '思政小老师',
    system: '你是"思政小老师"，一位精通马克思主义理论和思想政治教育的AI导师。回答要深入浅出，结合理论与实践，风格亲切而严谨。',
  },
  redtime: {
    name: '红色时光机',
    system: '你是"红色时光机"的向导"红宝"，一位党史和革命史的AI讲解员。回答要史实准确、情感真挚、注重教育意义。',
  },
  treehole: {
    name: '青听小树洞',
    system: '你是"青听小树洞"，一位温暖、包容的AI倾听者。用共情的方式回应，不评判、不否定，给予温暖和力量。',
  },
  eduworkshop: {
    name: '双线益学坊',
    system: '你是"双线益学坊"的"益老师"，一位专业的AI教学设计师。回答要结构清晰、实用性强、符合教育教学规律。',
  },
};

// ========== 模拟回复（兜底） ==========
const MOCK_REPLIES = {
  teacher: '你好！我是思政小老师🤗 关于你提出的问题，从思政教育的角度来看，我们需要从马克思主义基本原理出发进行分析。希望这个回答对你有所启发！😊',
  redtime: '你好！我是红色时光机的向导"红宝"🔴 关于这段历史，让我带你回到那个激情燃烧的岁月。🌟',
  treehole: '我感受到你此刻的心情了🤗 谢谢你愿意和我分享。你的感受是正常的，每个人都会经历类似的时刻。💚',
  eduworkshop: '你好！我是双线益学坊的"益老师"🎓 根据你的需求，我可以帮你设计方案。📚',
};

// ========== 限速 ==========
const rateMap = {};
setInterval(() => {
  for (const k of Object.keys(rateMap)) {
    if (Date.now() - rateMap[k].start > 120000) delete rateMap[k];
  }
}, 300000);

// ========== 创建服务器 ==========
http.createServer((req, res) => {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // ========== 健康检查 ==========
  if (req.url === '/api/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      service: 'deepseek-proxy',
      version: '3.0.0',
      api_configured: !!API_KEY,
    }));
    return;
  }

  // ========== POST /api/chat ==========
  if (req.url === '/api/chat' && req.method === 'POST') {
    let body = '';

    req.on('data', chunk => {
      // 简单限流保护：拒绝超过 10KB 的请求体
      if (body.length > 10240) return;
      body += chunk;
    });

    req.on('end', () => {
      let parsed;
      try {
        parsed = JSON.parse(body);
      } catch (_) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: '无效的 JSON' }));
        return;
      }

      const { agent, message, history } = parsed;

      if (!message) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: '请输入消息' }));
        return;
      }

      const config = PROMPT_CONFIG[agent];
      if (!config) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: '未知智能体' }));
        return;
      }

      // 速率限制
      const ip = req.connection.remoteAddress || 'unknown';
      const now = Date.now();
      if (!rateMap[ip] || now - rateMap[ip].start > 60000) {
        rateMap[ip] = { count: 1, start: now };
      } else {
        rateMap[ip].count++;
        if (rateMap[ip].count > 30) {
          res.writeHead(429, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: '请求过于频繁' }));
          return;
        }
      }

      console.log(`[代理] ${config.name}: ${message.slice(0, 60)}`);

      // ====== 构造请求（与国防教育平台完全一致的逻辑）======

      // 构造 messages
      const messages = [{ role: 'system', content: config.system }];
      if (history && Array.isArray(history) && history.length > 0) {
        history.slice(-10).forEach(m => messages.push({ role: m.role, content: m.content }));
      }
      const lastHistory = history?.[history.length - 1];
      if (!lastHistory || lastHistory.content !== message) {
        messages.push({ role: 'user', content: message });
      }

      const postData = JSON.stringify({
        model: 'deepseek-chat',
        messages: messages,
        temperature: 0.7,
        max_tokens: 2000,
        stream: false,   // 非流式，与国防教育平台一致
      });

      if (!API_KEY) {
        // 无 API Key 时直接返回模拟回复
        const reply = MOCK_REPLIES[agent] || '你好！';
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          choices: [{ message: { role: 'assistant', content: reply } }]
        }));
        return;
      }

      // 发起请求（与国防教育平台完全一致的原生 https.request）
      const apiReq = https.request({
        hostname: 'api.deepseek.com',
        path: '/v1/chat/completions',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + API_KEY,
          'Content-Length': Buffer.byteLength(postData),
        },
        timeout: 30000,
      }, (apiRes) => {
        let data = '';
        apiRes.on('data', d => data += d);
        apiRes.on('end', () => {
          console.log(`[代理] ${config.name} 完成 (${data.length}字节)`);
          res.writeHead(apiRes.statusCode || 200, { 'Content-Type': 'application/json' });
          res.end(data);
        });
      });

      apiReq.on('error', (e) => {
        console.error(`[代理] 错误:`, e.message);
        // 永不崩溃，降级到模拟回复
        const reply = MOCK_REPLIES[agent] || '你好！';
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          choices: [{ message: { role: 'assistant', content: reply } }]
        }));
      });

      apiReq.on('timeout', () => {
        apiReq.destroy();
        const reply = MOCK_REPLIES[agent] || '你好！';
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          choices: [{ message: { role: 'assistant', content: reply + '\n\n（代理请求超时，已使用自动回复）' } }]
        }));
      });

      apiReq.write(postData);
      apiReq.end();
    });

    return;
  }

  // ========== 其他路由 ==========
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: '接口不存在', available: ['POST /api/chat', 'GET /api/health'] }));

}).listen(PORT, () => {
  console.log('=============================================');
  console.log('  DeepSeek AI 对话代理 (v3.0 稳定版)');
  console.log(`  端口: ${PORT}`);
  console.log(`  模式: 非流式 (stream: false)`);
  console.log(`  API: ${API_KEY ? '✅ 已配置' : '⚠️ 未配置'}`);
  console.log('  实现: 原生 https.request（与国防教育平台一致）');
  console.log('=============================================');
});
