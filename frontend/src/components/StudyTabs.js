import React, { useState } from 'react';

/* ========== 学段/功能 Tabs 导航组件 ========== */
function StudyTabs({ tabs, defaultIndex, onChange }) {
  const [active, setActive] = useState(defaultIndex || 0);

  const handleClick = (index) => {
    setActive(index);
    if (onChange) onChange(index, tabs[index]);
  };

  return (
      <div className="flex flex-wrap gap-2 p-2 bg-white/40 backdrop-blur-lg rounded-xl border border-red-200/30 shadow-sm">
        {tabs.map((tab, i) => (
            <button
                key={i}
                onClick={() => handleClick(i)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    active === i
                        ? 'bg-red-100 text-red-700 border border-red-300 shadow-sm'
                        : 'text-gray-700 hover:text-gray-800 hover:bg-white/80 border border-transparent'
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