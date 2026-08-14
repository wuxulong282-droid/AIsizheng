import React, { useState } from 'react';

/* ========== 历史事件卡片（可展开详情） ========== */
function HistoryCard({ event }) {
  const [expanded, setExpanded] = useState(false);

  // 年代背景色
  const eraColors = {
    '旧民主主义': { bg: 'from-amber-900/40 to-amber-800/20', border: 'border-amber-500/30', text: 'text-amber-400' },
    '新民主主义': { bg: 'from-red-900/40 to-red-800/20', border: 'border-red-500/30', text: 'text-red-400' },
    '社会主义革命': { bg: 'from-blue-900/40 to-blue-800/20', border: 'border-blue-500/30', text: 'text-blue-400' },
    '改革开放': { bg: 'from-green-900/40 to-green-800/20', border: 'border-green-500/30', text: 'text-green-400' },
    '新时代': { bg: 'from-yellow-900/40 to-yellow-800/20', border: 'border-yellow-500/30', text: 'text-yellow-400' },
  };

  const ec = eraColors[event.era] || { bg: 'from-gray-900/40', border: 'border-gray-500/30', text: 'text-gray-400' };

  return (
    <div className={`glass-card p-4 border-l-4 ${ec.border} bg-gradient-to-br ${ec.bg}`}>
      <div className="flex items-start gap-3">
        {/* 年份 */}
        <div className="shrink-0 text-center min-w-[60px]">
          <div className={`text-lg font-bold ${ec.text}`}>{event.year}</div>
          <div className="text-[10px] text-gray-600">{event.era}</div>
        </div>

        {/* 内容 */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{event.icon}</span>
            <h4 className="text-gray-800 text-sm font-bold">{event.title}</h4>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            {expanded ? event.detail : event.brief}
          </p>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-red-400 hover:text-red-300 mt-1 transition-colors"
          >
            {expanded ? '收起 ▲' : '展开详情 ▼'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default HistoryCard;
