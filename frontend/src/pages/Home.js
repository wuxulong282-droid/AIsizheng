import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import AgentCard from '../components/AgentCard';
import Footer from '../components/Footer';
import { useRevealOnScroll } from '../api/useRevealOnScroll';
import BgmControl from '../components/BgmControl';

/* ========== 图片轮播组件 ========== */
function Carousel({ images }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div
      style={{
        width: '100vw',
        marginLeft: 'calc(-50vw + 50%)',
        height: '85vh',
        maxHeight: '700px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {images.map((name, i) => (
        <img
          key={name}
          src={`/${name}.png`}
          alt={`智能体配图 ${i+1}`}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
            opacity: i === current ? 1 : 0,
            transition: 'opacity 1.5s ease-in-out',
          }}
        />
      ))}
      {/* 轮播指示点 */}
      <div
        style={{
          position: 'absolute',
          bottom: '12px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '8px',
        }}
      >
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              width: i === current ? '20px' : '8px',
              height: '8px',
              borderRadius: '4px',
              border: 'none',
              backgroundColor: i === current ? '#ef4444' : 'rgba(255,255,255,0.4)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>
    </div>
  );
}

const agents = [
  {
    icon: '📚',
    title: '思政小老师',
    desc: 'AI思政答疑 · 分学段回答 · 时政思辨',
    path: '/teacher',
    color: '#ef4444',
    tags: ['思政教育', '时政分析']
  },
  {
    icon: '⭐',
    title: '红色时光机',
    desc: 'AI英模对话 · 红色故事库 · 沉浸体验',
    path: '/redtime',
    color: '#f59e0b',
    tags: ['红色文化', '英模对话']
  },
  {
    icon: '🌱',
    title: '青听小树洞',
    desc: '情绪倾诉 · AI陪伴 · 温暖守护',
    path: '/treehole',
    color: '#10b981',
    tags: ['心理健康', '情绪支持']
  },
  {
    icon: '🎓',
    title: '双线益学坊',
    desc: 'AI教案生成 · 公益课程 · 志愿活动',
    path: '/eduworkshop',
    color: '#3b82f6',
    tags: ['在线支教', '教案生成']
  },
];

const newDesc = '青思伴学 AI思政公益平台围绕"大中小学思政课一体化"建设目标，探索形成"AI+思政教育+成长陪伴+公益实践"深度融合的智能化育人新范式。创新打造"思政小老师""红色时光机""青听小树洞""双线益学坊"四大核心系统，不再局限于传统AI问答，而是通过课程学习路径、历史互动时间轴、心理成长陪伴、AI工作流实践工坊等场景化模块，增强学生的参与感、互动感与成长感，推动思政教育由"能听懂"向"愿参与、能实践、有成长"转化。';

function Home() {
  const [heroRef] = useRevealOnScroll(0.01);
  const [agentsRef] = useRevealOnScroll(0.1);
  const [statsRef] = useRevealOnScroll(0.1);
  const [featuresRef] = useRevealOnScroll(0.1);

  return (
    <div>
      {/* ====== Hero 区域 ====== */}
      <section ref={heroRef} className="min-h-screen flex items-center justify-center pt-20 pb-16 px-4 relative overflow-hidden">
        {/* 虚化背景图 */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: 'url(/hero-bg.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            filter: 'blur(4px) brightness(0.3)',
            transform: 'scale(1)',
          }}
        />
        {/* 渐变遮罩，让文字更清晰 */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/60 via-navy-950/30 to-navy-950" />
        <div className="max-w-4xl mx-auto text-center page-enter">
          <div className="mb-8 animate-float">
            <img
              src="/hero-icon.png"
              alt="青思伴学"
              className="w-24 h-24 mx-auto"
              style={{ borderRadius: '16px', objectFit: 'cover' }}
            />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient">青思伴学</span>
          </h1>
          <h2 className="text-xl md:text-2xl text-gray-400 mb-4">
            AI思政公益平台
          </h2>
          <p className="text-base md:text-lg text-gray-500 mb-4 max-w-2xl mx-auto">
            用AI点亮思想之光 · 让红色基因代代相传
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <span className="px-3 py-1 rounded-full text-xs bg-red-600/20 text-red-400 border border-red-500/30 pulse-ring">
              AI + 思政教育
            </span>
            <span className="px-3 py-1 rounded-full text-xs bg-yellow-600/20 text-yellow-400 border border-yellow-500/30">
              红色文化传播
            </span>
            <span className="px-3 py-1 rounded-full text-xs bg-green-600/20 text-green-400 border border-green-500/30">
              青少年成长陪伴
            </span>
            <span className="px-3 py-1 rounded-full text-xs bg-blue-600/20 text-blue-400 border border-blue-500/30">
              公益支教辅助
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/teacher"
              className="px-8 py-3 rounded-xl text-gray-800 font-medium text-base
                         bg-gradient-to-r from-red-600 to-red-800
                         hover:from-red-500 hover:to-red-700
                         transition-all shadow-lg shadow-red-600/25 animate-glow"
            >
              开始思政学习
            </Link>
            <Link
              to="/dashboard"
              className="px-8 py-3 rounded-xl text-gray-300 font-medium text-base
                         border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all"
            >
              查看数据驾驶舱
            </Link>
          </div>

          {/* 背景音乐控制 */}
          <div className="mt-8 flex justify-center">
            <BgmControl />
          </div>
        </div>
      </section>

      {/* ====== 四大智能体 ====== */}
      <section ref={agentsRef} className="max-w-7xl mx-auto px-4 py-10">
        <div className={`text-center mb-8 ${agentsRef.current ? 'visible' : ''}`}>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">四大 AI 智能体</h2>
          <p className="text-gray-500 mb-6">多智能体协同，全方位服务思政教育</p>
          {/* 配图：单张放大，从左到右轮播 */}
          <Carousel images={['agent-1', 'agent-2', 'agent-3', 'agent-4']} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {agents.map((agent, i) => (
            <div key={i} className="reveal-scale" style={{ transitionDelay: `${i * 100}ms` }}>
              <AgentCard {...agent} />
            </div>
          ))}
        </div>
      </section>

      {/* ====== 数据统计 ====== */}
      <section ref={statsRef} className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">平台数据</h2>
          <p className="text-gray-500">用数据见证思政教育的AI力量</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { label: '注册用户', value: 1247, icon: '👤' },
            { label: 'AI服务次数', value: 18632, icon: '💬' },
            { label: '课程资源', value: 186, icon: '📖' },
            { label: '服务时长', value: 3816, icon: '⏰' },
            { label: '教学案例', value: 328, icon: '📝' },
            { label: '志愿活动', value: 54, icon: '🎓' },
          ].map((item, i) => (
            <div key={i} className="glass-card p-5 text-center scan-line">
              <div className="text-2xl mb-2">{item.icon}</div>
              <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-1 count-animate">
                {typeof item.value === 'number' ? item.value.toLocaleString() : item.value}
              </div>
              <div className="text-xs text-gray-500">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ====== 创新范式 ====== */}
      <section ref={featuresRef} className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">创新范式</h2>
          <p className="text-gray-500 mb-4">AI+思政教育+成长陪伴+公益实践</p>
          <div className="max-w-4xl mx-auto">
            <div className="glass-card p-6">
              <p className="text-gray-200 text-base leading-relaxed" style={{ lineHeight: '1.9' }}>
                青思伴学 AI思政公益平台围绕"大中小学思政课一体化"建设目标，探索形成"AI+思政教育+成长陪伴+公益实践"深度融合的智能化育人新范式。创新打造"思政小老师""红色时光机""青听小树洞""双线益学坊"四大核心系统，不再局限于传统AI问答，而是通过课程学习路径、历史互动时间轴、心理成长陪伴、AI工作流实践工坊等场景化模块，增强学生的参与感、互动感与成长感，推动思政教育由"能听懂"向"愿参与、能实践、有成长"转化。
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* 调试按钮：重置身份选择 */}
      <button
        onClick={() => {
          localStorage.removeItem('aisizheng_identity');
          window.location.reload();
        }}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 9999,
          background: 'rgba(0,0,0,0.5)',
          color: 'rgba(255,255,255,0.6)',
          border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: '8px',
          padding: '6px 14px',
          fontSize: '12px',
          cursor: 'pointer',
          backdropFilter: 'blur(8px)',
        }}
      >
        重置身份
      </button>
    </div>
  );
}

export default Home;