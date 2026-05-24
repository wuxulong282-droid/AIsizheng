import React, { useState } from 'react';

/**
 * 身份选择遮罩 — 固定覆盖全站
 *
 * 核心逻辑（同步）：
 *   show 的初始值由惰性函数直接读取 localStorage 决定
 *   不依赖 useEffect / 异步回调 / 延迟渲染
 *   用户选择后伴随淡出动画关闭
 */

const STORAGE_KEY = 'aisizheng_identity';

export function getStoredIdentity() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    if (val === 'student' || val === 'teacher') return val;
  } catch (_) {}
  return null;
}

export function clearIdentity() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (_) {}
}

export default function IdentitySelect({ onEnter }) {
  const [selected, setSelected] = useState('student');
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  const handleEnter = () => {
    try {
      localStorage.setItem(STORAGE_KEY, selected);
    } catch (_) {}

    // 淡出动画后回调
    setFading(true);
    setTimeout(() => {
      setVisible(false);
      if (onEnter) onEnter(selected);
    }, 300);
  };

  // 已确定 → 不渲染任何内容
  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{
        background: fading
          ? 'linear-gradient(135deg, #7a0000 0%, #4a0000 100%)'
          : 'linear-gradient(135deg, #7a0000 0%, #4a0000 100%)',
        transition: 'opacity 300ms ease-out',
        opacity: fading ? 0 : 1,
      }}
    >
      <div className="w-full max-w-xl mx-auto px-6 py-12 text-center">
        {/* Logo + 标题 */}
        <div className="mb-4">
          <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
            <img
              src="/identity-logo.png"
              alt="青思伴学"
              className="w-full h-full object-contain drop-shadow-lg"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide">
            青思伴学
          </h1>
          <p className="text-white/60 text-sm mt-2 max-w-sm mx-auto leading-relaxed">
            大中小学思政课课后AI服务公益平台
          </p>
        </div>

        {/* 选择身份标题 */}
        <div className="mt-10 mb-8">
          <h2 className="text-2xl font-bold text-white">请选择您的身份</h2>
          <p className="text-white/50 text-sm mt-2">
            不同身份将为您推荐更适合的功能与内容
          </p>
        </div>

        {/* 身份卡片 */}
        <div className="grid grid-cols-2 gap-4">
          {/* 学生 */}
          <button
            onClick={() => setSelected('student')}
            className={`relative rounded-2xl p-6 text-center transition-all duration-300 cursor-pointer ${
              selected === 'student'
                ? 'bg-white/15 border-2 border-white shadow-lg shadow-white/10'
                : 'bg-white/5 border-2 border-transparent hover:bg-white/10'
            }`}
          >
            <div className="text-5xl mb-4">📚</div>
            <div className="text-xl font-bold text-white mb-2">学生</div>
            <div className="text-white/55 text-xs leading-relaxed">
              课后答疑、历史探索、心理倾诉、实践学习
            </div>
            <div className="mt-4 flex justify-center">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                selected === 'student'
                  ? 'border-white bg-white'
                  : 'border-white/30'
              }`}>
                {selected === 'student' && (
                  <svg className="w-3 h-3 text-red-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
          </button>

          {/* 老师 */}
          <button
            onClick={() => setSelected('teacher')}
            className={`relative rounded-2xl p-6 text-center transition-all duration-300 cursor-pointer ${
              selected === 'teacher'
                ? 'bg-white/15 border-2 border-white shadow-lg shadow-white/10'
                : 'bg-white/5 border-2 border-transparent hover:bg-white/10'
            }`}
          >
            <div className="text-5xl mb-4">👨‍🏫</div>
            <div className="text-xl font-bold text-white mb-2">老师</div>
            <div className="text-white/55 text-xs leading-relaxed">
              教案生成、活动策划、数据驾驶舱、资源库
            </div>
            <div className="mt-4 flex justify-center">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                selected === 'teacher'
                  ? 'border-white bg-white'
                  : 'border-white/30'
              }`}>
                {selected === 'teacher' && (
                  <svg className="w-3 h-3 text-red-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
          </button>
        </div>

        {/* 进入平台按钮 */}
        <button
          onClick={handleEnter}
          className="mt-10 w-full max-w-xs mx-auto block bg-white text-red-900 font-bold text-lg rounded-xl py-3.5
                     hover:bg-white/90 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-black/20"
        >
          进入平台
        </button>

        <p className="mt-6 text-white/35 text-xs">
          您的选择仅用于个性化展示，随时可在导航栏中更改
        </p>
      </div>
    </div>
  );
}
