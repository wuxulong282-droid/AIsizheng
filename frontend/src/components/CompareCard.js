import React from 'react';

/* ========== 时代发展对比卡片 ========== */
function CompareCard({ title, before, after, unit }) {
  return (
    <div className="glass-card p-4">
      <h4 className="text-gray-800 text-sm font-bold mb-3 text-center">{title}</h4>
      <div className="flex items-center gap-3">
        {/* 改革前 */}
        <div className="flex-1 text-center p-3 rounded-lg bg-white/5">
          <div className="text-[10px] text-gray-500 mb-1">改革开放前</div>
          <div className="text-xl font-bold text-red-400">{before}</div>
          <div className="text-[10px] text-gray-600">{unit}</div>
        </div>

        {/* 箭头 */}
        <div className="text-gray-500 shrink-0">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </div>

        {/* 改革后 */}
        <div className="flex-1 text-center p-3 rounded-lg bg-green-600/10 border border-green-500/20">
          <div className="text-[10px] text-green-400 mb-1">改革开放后</div>
          <div className="text-xl font-bold text-green-400">{after}</div>
          <div className="text-[10px] text-gray-600">{unit}</div>
        </div>
      </div>
    </div>
  );
}

export default CompareCard;
