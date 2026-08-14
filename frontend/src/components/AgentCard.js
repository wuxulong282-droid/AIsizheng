import React from 'react';
import { Link } from 'react-router-dom';

/* ========== 智能体入口卡片 ========== */
function AgentCard({ icon, title, desc, path, color, tags }) {
  return (
    <Link to={path}>
      <div
        className="glass-card p-6 cursor-pointer group h-full"
        style={{ borderTop: `3px solid ${color}` }}
      >
        <div className="flex items-start gap-4">
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0"
            style={{ background: `${color}20` }}
          >
            {icon}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-gray-800 font-bold text-lg mb-2 group-hover:text-red-400 transition-colors">
              {title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-3">{desc}</p>
            {tags && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{ background: `${color}15`, color: color }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="text-gray-500 group-hover:text-red-400 transition-colors mt-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default AgentCard;
