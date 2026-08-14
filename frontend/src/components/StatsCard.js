import React from 'react';

function StatsCard({ icon, label, value, color }) {
  return (
    <div
      className="glass-card p-4 text-center group cursor-pointer"
      style={{ borderTop: `2px solid ${color}44` }}
    >
      <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">
        {value?.toLocaleString() || '--'}
      </div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  );
}

export default StatsCard;
