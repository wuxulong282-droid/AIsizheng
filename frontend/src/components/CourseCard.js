import React from 'react';

/* ========== 课程学习卡片（适配后端真实数据） ========== */
function CourseCard({ course }) {
  // 课程封面颜色（用渐变色替代图片）
  const coverGradients = [
    'from-red-600 to-red-900',
    'from-yellow-600 to-yellow-900',
    'from-green-600 to-green-900',
    'from-blue-600 to-blue-900',
    'from-purple-600 to-purple-900',
    'from-pink-600 to-pink-900',
    'from-indigo-600 to-indigo-900',
    'from-teal-600 to-teal-900',
  ];

  const gradient = coverGradients[course.id % coverGradients.length];

  // 格式化观看人数（万/千）
  const formatViews = (num) => {
    if (num >= 10000) return (num / 10000).toFixed(1) + 'w';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return num;
  };

  return (
      <div className="glass-card overflow-hidden group cursor-pointer">
        {/* 封面 */}
        <div className={`h-28 bg-gradient-to-br ${gradient} flex items-center justify-center relative overflow-hidden`}>
          {/* 装饰粒子 */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-2 left-4 w-2 h-2 bg-white rounded-full" />
            <div className="absolute top-6 right-8 w-1.5 h-1.5 bg-white rounded-full" />
            <div className="absolute bottom-4 left-8 w-2 h-2 bg-white rounded-full" />
            <div className="absolute bottom-6 right-4 w-1 h-1 bg-white rounded-full" />
          </div>
          <span className="text-3xl relative z-10">{course.icon}</span>
        </div>

        {/* 内容 */}
        <div className="p-3">
          <h4 className="text-gray-800 text-sm font-bold mb-1 truncate group-hover:text-red-400 transition-colors">
            {course.title}
          </h4>
          <p className="text-gray-500 text-xs mb-2 line-clamp-2">{course.desc}</p>

          {/* 底部数据：观看人数 + 热度条 */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>👁 {formatViews(course.views)} 次观看</span>
            <div className="flex items-center gap-1.5">
              <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                    className="h-full bg-red-500 rounded-full"
                    style={{ width: `${Math.min(course.heat, 100)}%` }}
                />
              </div>
              <span className="text-red-400 font-medium">{course.heat}°</span>
            </div>
          </div>
        </div>
      </div>
  );
}

export default CourseCard;