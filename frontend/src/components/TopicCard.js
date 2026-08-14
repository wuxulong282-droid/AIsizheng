import React, { useState } from 'react';

/* ========== 话题/思辨互动卡片 ========== */
function TopicCard({ icon, title, desc, aiReply }) {
  const [showReply, setShowReply] = useState(false);

  return (
    <div className="glass-card p-4">
      <div className="flex items-start gap-3">
        <span className="text-2xl shrink-0">{icon}</span>
        <div className="flex-1">
          <h4 className="text-gray-800 text-sm font-bold mb-1">{title}</h4>
          <p className="text-gray-500 text-xs mb-3">{desc}</p>
          <button
            onClick={() => setShowReply(!showReply)}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg
                       bg-red-600/10 text-red-400 border border-red-500/20
                       hover:bg-red-600/20 transition-all"
          >
            <span>{showReply ? '🤖 收起' : '🤖 AI怎么看'}</span>
          </button>

          {showReply && (
            <div className="mt-3 p-3 rounded-lg bg-red-600/5 border border-red-500/10 animate-[fadeIn_0.3s_ease-out]">
              <p className="text-xs text-gray-300 leading-relaxed">{aiReply}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TopicCard;
