import React from 'react';

/* ========== 教案/方案模块卡片 ========== */
function TemplateCard({ icon, title, content, color }) {
  return (
    <div className="glass-card p-4 hover:border-blue-500/30 transition-all">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{icon}</span>
        <h4 className="text-gray-800 text-xs font-bold">{title}</h4>
      </div>
      <div className="space-y-1.5">
        {content.map((item, i) => (
          <p key={i} className="text-[11px] text-gray-400 flex items-start gap-1.5">
            <span className="text-blue-400 shrink-0 mt-0.5">•</span>
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}

export default TemplateCard;
