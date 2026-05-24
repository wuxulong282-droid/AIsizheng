import React, { useState } from 'react';

/* ========== 学段/功能 Tabs 导航组件 ========== */
function StudyTabs({ tabs, defaultIndex, onChange }) {
  const [active, setActive] = useState(defaultIndex || 0);

  const handleClick = (index) => {
    setActive(index);
    if (onChange) onChange(index, tabs[index]);
  };

  return (
    <div className="flex flex-wrap gap-2 p-1 bg-white/5 rounded-xl border border-white/10">
      {tabs.map((tab, i) => (
        <button
          key={i}
          onClick={() => handleClick(i)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            active === i
              ? 'bg-red-600/20 text-red-400 border border-red-500/30 shadow-lg shadow-red-600/10'
              : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
          }`}
        >
          {tab.icon && <span className="mr-1.5">{tab.icon}</span>}
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default StudyTabs;
