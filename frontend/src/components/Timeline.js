import React from 'react';

/* ========== 时间轴 / 成长路线组件 ========== */
function Timeline({ items, color }) {
  return (
    <div className="relative">
      {/* 主线 */}
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-red-600/40 via-red-500/20 to-red-600/40" />

      <div className="space-y-4">
        {items.map((item, i) => (
          <div key={i} className="relative pl-10">
            {/* 节点 */}
            <div
              className={`absolute left-2.5 top-1 w-3 h-3 rounded-full border-2 ${
                item.active
                  ? 'bg-red-500 border-red-400 shadow-lg shadow-red-500/30'
                  : 'bg-white/5 border-white/20'
              }`}
            />

            {/* 卡片 */}
            <div className={`glass-card p-3 ${item.active ? 'border-red-500/20' : ''}`}>
              <div className="flex items-center justify-between mb-1">
                <span className={`text-sm font-bold ${item.active ? 'text-red-400' : 'text-gray-800'}`}>
                  {item.title}
                </span>
                {item.badge && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-red-600/20 text-red-400 border border-red-500/30">
                    {item.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Timeline;
