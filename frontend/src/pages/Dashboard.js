import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import StatsCard from '../components/StatsCard';
import Footer from '../components/Footer';

/* ========== 数据驾驶舱页面 ========== */
function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const API_URL = process.env.REACT_APP_PROXY_URL || 'http://localhost:3002';
    fetch(`${API_URL}/api/stats`)
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(() => {
        setStats({
          aiServices: 18632,
          redResources: 143,
          volunteerHours: 3816,
          studentsHelped: 1247,
          emotionalAlerts: 67,
          platformActive: 328
        });
      });
  }, []);

  // 近7天用户活跃趋势数据
  const activityData = [
    { day: '周一', users: 312 },
    { day: '周二', users: 428 },
    { day: '周三', users: 395 },
    { day: '周四', users: 512 },
    { day: '周五', users: 487 },
    { day: '周六', users: 298 },
    { day: '周日', users: 256 },
  ];

  // 各模块使用频次数据
  const moduleUsageData = [
    { name: '思政小老师', count: 4820 },
    { name: '红色时光机', count: 3560 },
    { name: '青听小树洞', count: 2890 },
    { name: '双线益学坊', count: 2130 },
    { name: 'AI教案生成', count: 1680 },
    { name: '志愿活动', count: 890 },
  ];

  return (
    <div className="pt-20 pb-10 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* 页面头部 */}
        <div className="text-center mb-12">
          <div className="text-4xl mb-4">📊</div>
          <h1 className="text-3xl font-bold text-gradient mb-2">数据驾驶舱</h1>
          <p className="text-gray-500 text-sm">平台运营数据可视化 · 见证AI思政的力量</p>
        </div>

        {/* 核心指标 */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-8">
          <StatsCard icon="👥" label="平台用户" value="1,247 人" color="#ef4444" />
          <StatsCard icon="🤖" label="AI互动次数" value="18,632 次" color="#f59e0b" />
          <StatsCard icon="📖" label="思政课程资源" value="186 个" color="#10b981" />
          <StatsCard icon="🏛️" label="历史知识节点" value="143 个" color="#3b82f6" />
          <StatsCard icon="💚" label="心理成长内容" value="67 条" color="#8b5cf6" />
          <StatsCard icon="📝" label="AI生成教案" value="328 份" color="#ec4899" />
          <StatsCard icon="🎓" label="志愿活动案例" value="54 个" color="#06b6d4" />
          <StatsCard icon="⏰" label="累计学习时长" value="3,816 小时" color="#84cc16" />
        </div>

        {/* 新增图表区域 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* 折线图：近7天用户活跃趋势 */}
          <div className="glass-card p-6">
            <h3 className="text-gray-800 font-bold mb-4">📈 近7天用户活跃趋势</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={activityData}>
                <XAxis dataKey="day" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(30,30,40,0.9)',
                    border: '1px solid rgba(220,38,38,0.3)',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#dc2626"
                  strokeWidth={2}
                  dot={{ fill: '#dc2626', r: 4 }}
                  activeDot={{ r: 6, fill: '#ef4444' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* 柱状图：各模块使用频次对比 */}
          <div className="glass-card p-6">
            <h3 className="text-gray-800 font-bold mb-4">📊 各模块使用频次对比</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={moduleUsageData}>
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={10} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(30,30,40,0.9)',
                    border: '1px solid rgba(220,38,38,0.3)',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Bar dataKey="count" fill="#dc2626" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 服务覆盖区域 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-6">
            <h3 className="text-gray-800 font-bold mb-4">🏫 服务覆盖</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: '合作学校', value: '36 所', icon: '🏫' },
                { label: '覆盖省份', value: '12 省', icon: '🗺️' },
                { label: '志愿教师', value: '268 人', icon: '👨‍🏫' },
                { label: '公益课程', value: '156 门', icon: '📚' },
              ].map((item, i) => (
                <div key={i} className="bg-white/5 rounded-xl p-4 text-center">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="text-xl font-bold text-gray-800 mb-1">{item.value}</div>
                  <div className="text-xs text-gray-500">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 情绪预警统计 */}
          <div className="glass-card p-6">
            <h3 className="text-gray-800 font-bold mb-4">💚 情绪健康守护</h3>
            <div className="space-y-3">
              {[
                { label: '本月情绪咨询', value: 386, color: '#10b981' },
                { label: '已处理预警', value: 98, color: '#3b82f6' },
                { label: '危机转介案例', value: 12, color: '#f59e0b' },
                { label: '持续跟进中', value: 18, color: '#ef4444' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between bg-white/5 rounded-lg px-4 py-3">
                  <span className="text-sm text-gray-300">{item.label}</span>
                  <span className="text-sm font-bold" style={{ color: item.color }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Dashboard;