import React from 'react';

/* ========== 心理成长知识卡片 ========== */
function KnowledgeCard({ icon, title, desc, color, tips }) {
  return (
    <div className="glass-card p-4 group cursor-pointer hover:border-green-500/30 transition-all">
      <div className="flex items-start gap-3">
        <span className="text-2xl shrink-0">{icon}</span>
        <div className="flex-1 min-w-0">
          <h4 className="text-gray-800 text-sm font-bold mb-1 group-hover:text-green-400 transition-colors">{title}</h4>
          <p className="text-gray-500 text-xs mb-2">{desc}</p>
          {tips && tips.length > 0 && (
            <div className="space-y-1">
              {tips.map((tip, i) => (
                <p key={i} className="text-[11px] text-gray-500 flex items-start gap-1.5">
                  <span className="text-green-500 shrink-0">•</span>
                  {tip}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default KnowledgeCard;
