import { useAuth } from '../context/AuthContext';
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
/* ========== 导航配置 ========== */
const navItems = [
  { path: '/', label: '首页', icon: '🏠' },
  { path: '/teacher', label: '思政小老师', icon: '📚' },
  { path: '/redtime', label: '红色时光机', icon: '⭐' },
  { path: '/treehole', label: '青听小树洞', icon: '🌱' },
  { path: '/eduworkshop', label: '双线益学坊', icon: '🎓' },
  { path: '/dashboard', label: '数据驾驶舱', icon: '📊' },
];

function Navbar({ onSwitchIdentity }) {
  const {user} = useAuth();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 在函数内部，useLocation 之后添加
  const hideNavbarPaths = ['/shishi']; // 如果需要隐藏其他页面也可以加进来
  const shouldHide = hideNavbarPaths.includes(location.pathname) || location.pathname.startsWith('/course/');
  if (shouldHide) return null;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/70 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="青思伴学"
              className="w-12 h-12"
              style={{ borderRadius: '10px', objectFit: 'cover' }}
            />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gradient leading-tight">青思伴学</span>
              <span className="text-[11px] text-gray-500 leading-tight mt-0.5 whitespace-nowrap">大中小学思政课课后AI服务公益平台</span>
            </div>
          </Link>

          {/* 桌面导航 + 音乐控制 */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 rounded-lg text-sm transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-red-600/20 text-red-400 border border-red-500/30'
                      : 'text-gray-700 hover:text-gray-800 hover:bg-white/5'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}

            {/* 个人中心 / 登录按钮 */}
            <div className="ml-2">
              {user ? (
                  <Link
                      to="/profile"
                      className="px-3 py-2 rounded-lg text-sm transition-all duration-200 flex items-center gap-1.5
                 text-gray-700 hover:text-gray-800 hover:bg-white/5"
                  >
                    <span>👤</span>
                    <span>{user.username}</span>
                  </Link>
              ) : (
                  <Link
                      to="/login"
                      className="px-3 py-2 rounded-lg text-sm transition-all duration-200 flex items-center gap-1.5
                 text-gray-700 hover:text-gray-800 hover:bg-white/5"
                  >
                    <span>🔑</span>
                    <span>登录</span>
                  </Link>
              )}
            </div>

            {/* 切换身份按钮 */}
            {onSwitchIdentity && (
              <button
                onClick={onSwitchIdentity}
                className="px-3 py-2 rounded-lg text-sm transition-all duration-200 flex items-center gap-1.5
                           text-gray-700 hover:text-gray-800 hover:bg-white/5 ml-1"
                title="切换身份"
              >
                <span>🔄</span>
                <span className="hidden xl:inline">切换身份</span>
              </button>
            )}
          </div>

          {/* 管理员入口（仅管理员可见） */}
          {user && user.role === 'admin' && (
              <Link
                  to="/admin/users"
                  className="px-3 py-2 rounded-lg text-sm transition-all duration-200 flex items-center gap-1.5
               text-yellow-400 hover:text-yellow-300 hover:bg-white/5 ml-1"
              >
                <span>⚙️</span>
                <span>管理</span>
              </Link>
          )}

          {/* 移动端菜单按钮 */}
          <div className="flex items-center gap-1 md:hidden">
            <button
              className="text-gray-700 hover:text-gray-800 p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* 移动端菜单 */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-white/10">
            <div className="grid grid-cols-2 gap-2 pt-4">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-3 rounded-lg text-sm transition-all flex items-center gap-2 ${
                      isActive
                        ? 'bg-red-600/20 text-red-400 border border-red-500/30'
                        : 'text-gray-700 hover:text-gray-800 hover:bg-white/5'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
            {/* 切换身份入口 */}
            {onSwitchIdentity && (
              <button
                onClick={onSwitchIdentity}
                className="ml-2 p-2 text-xs text-gray-800/40 hover:text-gray-800/80 transition-colors"
                title="切换身份"
              >
                🔄
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
