import React from 'react';

/* ========== 实践案例卡片 ========== */
function CaseCard({ icon, title, desc, tags, color }) {
  return (
      <div className="glass-card p-4 group cursor-pointer hover:border-blue-500/30 transition-all">
        <div className="flex items-start gap-3">
          <span className="text-2xl shrink-0">{icon}</span>
          <div className="flex-1 min-w-0">
            <h4 className="text-gray-800 text-sm font-bold mb-1 group-hover:text-blue-400 transition-colors">{title}</h4>
            <p className="text-xs text-gray-400 leading-relaxed mb-2">{desc}</p>
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag, i) => (
                  <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-blue-600/10 text-blue-400 border border-blue-500/20">
                {tag}
              </span>
              ))}
            </div>
          </div>
        </div>
      </div>
  );
}

export default CaseCard;
