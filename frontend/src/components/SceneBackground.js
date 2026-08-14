import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/* ========== 根据路由返回对应的背景配置 ========== */
function getBgConfig(pathname) {
  switch (pathname) {
    case '/':
      return {
        id: 'home',
        particles: { count: 40, color: 'rgba(220,38,38,0.1)', size: [2, 5] },
        grid: true,
        glowColor: 'rgba(220,38,38,0.08)',
        mountainLines: true,
      };
    case '/teacher':
      return {
        id: 'teacher',
        particles: { count: 25, color: 'rgba(59,130,246,0.2)', size: [2, 4] },
        grid: true,
        glowColor: 'rgba(59,130,246,0.06)',
        nodes: { count: 8, lineColor: 'rgba(59,130,246,0.12)' },
      };
    case '/redtime':
      return {
        id: 'redtime',
        particles: { count: 20, color: 'rgba(245,158,11,0.25)', size: [1, 3] },
        grid: false,
        glowColor: 'rgba(245,158,11,0.08)',
        texture: true,
      };
    case '/treehole':
      return {
        id: 'treehole',
        particles: { count: 35, color: 'rgba(16,185,129,0.25)', size: [1, 3] },
        grid: false,
        glowColor: 'rgba(16,185,129,0.06)',
        stars: true,
      };
    case '/eduworkshop':
      return {
        id: 'workshop',
        particles: { count: 20, color: 'rgba(139,92,246,0.2)', size: [2, 4] },
        grid: true,
        glowColor: 'rgba(139,92,246,0.08)',
        nodes: { count: 6, lineColor: 'rgba(139,92,246,0.12)' },
      };
    default:
      return {
        id: 'default',
        particles: { count: 15, color: 'rgba(220,38,38,0.15)', size: [1, 3] },
        grid: false,
        glowColor: 'rgba(220,38,38,0.05)',
      };
  }
}

function SceneBackground() {
  const location = useLocation();
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const config = getBgConfig(location.pathname);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: -1000, y: -1000 };
    let w, h;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });

    // 粒子
    for (let i = 0; i < config.particles.count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5 - 0.2,
        r: config.particles.size[0] + Math.random() * (config.particles.size[1] - config.particles.size[0]),
        alpha: 0.2 + Math.random() * 0.5,
        color: config.particles.color,
      });
    }

    const drawGrid = () => {
      if (!config.grid) return;
      ctx.strokeStyle = 'rgba(255,255,255,0.03)';
      ctx.lineWidth = 0.5;
      const step = 60;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    };

    const drawLines = () => {
      if (!config.nodes) return;
      const nodes = config.nodes;
      // 画随机连接线
      for (let i = 0; i < nodes.count; i++) {
        const x = (i / nodes.count) * w + (Math.sin(Date.now() / 3000 + i) * 40);
        const y = (i % 3) * (h / 3) + (Math.cos(Date.now() / 4000 + i) * 40);
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        ctx.fill();
      }
    };

    const drawMountains = () => {
      if (!config.mountainLines) return;
      ctx.strokeStyle = 'rgba(220,38,38,0.06)';
      ctx.lineWidth = 1.5;
      const time = Date.now() / 8000;
      for (let row = 0; row < 3; row++) {
        const baseY = h - 80 - row * 50;
        ctx.beginPath();
        ctx.moveTo(0, baseY);
        for (let x = 0; x < w; x += 5) {
          const y = baseY + Math.sin((x + time * 100) * 0.003 + row) * 20 + Math.sin((x + time * 50) * 0.008) * 10;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h + 10);
        ctx.lineTo(0, h + 10);
        ctx.closePath();
        ctx.fillStyle = `rgba(220,38,38,${0.02 - row * 0.005})`;
        ctx.fill();
      }
    };

    const drawStars = () => {
      if (!config.stars) return;
      const time = Date.now() / 2000;
      for (let i = 0; i < 30; i++) {
        const x = (i * 137.5) % w;
        const y = (i * 89.3) % (h * 0.6);
        const alpha = 0.2 + Math.sin(time + i * 1.7) * 0.15;
        const r = 0.5 + Math.sin(time + i * 0.7) * 0.5;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(0.3, r), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${Math.max(0, alpha)})`;
        ctx.fill();
      }
    };

    const drawTexture = () => {
      if (!config.texture) return;
      // 轻微胶片颗粒纹理
      ctx.fillStyle = 'rgba(245,158,11,0.015)';
      const time = Date.now() / 6000;
      for (let i = 0; i < 10; i++) {
        const x = (i * w / 10) + Math.sin(time + i) * 30;
        ctx.fillRect(x - 1, 0, 2, h);
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, w, h);

      drawGrid();
      drawLines();
      drawMountains();
      drawStars();
      drawTexture();

      // 粒子
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // 鼠标吸引
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          p.vx += dx * 0.00005;
          p.vy += dy * 0.00005;
        }

        // 速度限制
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed > 1) { p.vx *= 0.98; p.vy *= 0.98; }

        // 边界回弹
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) { p.y = h; p.vy *= -0.5; }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace(')', `,${p.alpha})`).replace('rgba', 'rgba');
        ctx.fill();

        // 鼠标连接线
        if (dist < 250) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(220,38,38,${(1 - dist / 250) * 0.12})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [location.pathname]);

  // 根据路由生成渐变背景
  const getGradient = () => {
    const path = location.pathname;
    if (path === '/') return 'linear-gradient(180deg, #f5c6c6 0%, #e8b8b8 100%)';          // 首页：暖红加深
    if (path === '/teacher') return 'linear-gradient(180deg, #f5c6c6 0%, #e8b8b8 100%)';   // Teacher：浅红加深
    if (path === '/redtime') return 'linear-gradient(180deg, #ffecb3 0%, #ffcc80 100%)';   // 红色时光机：金黄加深
    if (path === '/treehole') return 'linear-gradient(180deg, #c8e6c9 0%, #81c784 100%)';  // 树洞：翠绿加深
    if (path === '/eduworkshop') return 'linear-gradient(180deg, #e1bee7 0%, #b39ddb 100%)'; // 双线益学坊：淡紫加深
    return 'linear-gradient(180deg, #f5c6c6 0%, #e8b8b8 100%)';                            // 默认浅红
  };

  return (
    <>
      {/* 渐变背景层 */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{ background: getGradient() }}
      />
      {/* Canvas 粒子动画层 */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[1]"
      />
    </>
  );
}

export default SceneBackground;
