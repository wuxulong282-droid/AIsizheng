import React from 'react';
import { Link } from 'react-router-dom';
import StudyTabs from '../components/StudyTabs';
import CourseCard from '../components/CourseCard';
import Timeline from '../components/Timeline';
import TopicCard from '../components/TopicCard';
import ChatBox from '../components/ChatBox';

/* ========== 假数据：学段课程 ========== */
const coursesByLevel = {
  0: [ // 小学启蒙
    { id: 0, icon: '🇨🇳', title: '爱国主义启蒙', desc: '认识国旗国歌，培养爱国情感', students: '2.3w', progress: 78 },
    { id: 1, icon: '🤝', title: '文明礼貌我知道', desc: '学习日常礼仪和文明行为规范', students: '1.8w', progress: 65 },
    { id: 2, icon: '🌍', title: '我们的大中国', desc: '了解祖国的地理和民族文化', students: '1.5w', progress: 82 },
    { id: 3, icon: '⭐', title: '英雄故事会', desc: '学习革命小英雄的感人事迹', students: '2.1w', progress: 91 },
  ],
  1: [ // 初中认知
    { id: 4, icon: '📜', title: '社会主义核心价值观', desc: '理解12个关键词的深刻内涵', students: '3.2w', progress: 60 },
    { id: 5, icon: '⚖️', title: '道德与法治基础', desc: '树立法治意识，做守法公民', students: '2.8w', progress: 55 },
    { id: 6, icon: '🧭', title: '人生价值观探索', desc: '思考人生意义，树立正确价值观', students: '2.5w', progress: 45 },
    { id: 7, icon: '🛡️', title: '国家安全教育', desc: '了解国家安全，增强防范意识', students: '2.0w', progress: 70 },
  ],
  2: [ // 高中思辨
    { id: 8, icon: '🏛️', title: '中国式现代化', desc: '深入理解中国式现代化的内涵', students: '4.1w', progress: 42 },
    { id: 9, icon: '🌐', title: '国际视野与大国外交', desc: '分析国际形势，理解外交政策', students: '3.5w', progress: 38 },
    { id: 10, icon: '🧬', title: '哲学与人生', desc: '运用马克思主义哲学分析问题', students: '3.8w', progress: 35 },
    { id: 11, icon: '📊', title: '共同富裕理论与实践', desc: '理解共同富裕的深刻含义', students: '3.2w', progress: 28 },
  ],
  3: [ // 大学理论
    { id: 12, icon: '📖', title: '马克思主义基本原理', desc: '系统学习马克思主义哲学、政经', students: '5.6w', progress: 25 },
    { id: 13, icon: '✍️', title: '新时代中国特色社会主义', desc: '深入学习习近平新时代思想', students: '5.2w', progress: 20 },
    { id: 14, icon: '🏗️', title: '改革开放史', desc: '回顾改革开放伟大历程', students: '4.8w', progress: 30 },
    { id: 15, icon: '🎯', title: '青年理想信念教育', desc: '坚定理想信念，担当时代责任', students: '4.5w', progress: 15 },
  ],
};

/* ========== 成长路线 ========== */
const growthPath = [
  { title: '小学启蒙', desc: '爱国情感萌芽 · 文明习惯养成', badge: '启蒙阶段', active: false },
  { title: '初中认知', desc: '价值观念形成 · 法治意识树立', badge: '认知阶段', active: false },
  { title: '高中思辨', desc: '理论思维能力 · 国际视野拓展', badge: '思辨阶段', active: false },
  { title: '大学理论', desc: '系统理论学习 · 实践能力提升', badge: '理论阶段', active: true },
];

/* ========== 时政互动话题 ========== */
const topics = [
  {
    icon: '💭',
    title: 'AI怎么看新时代青年责任？',
    desc: '站在新时代的起点，青年一代应该肩负怎样的历史使命？',
    aiReply: '新时代青年肩负着实现中华民族伟大复兴的历史使命。具体而言：\n\n1️⃣ 坚定理想信念：树立共产主义远大理想，坚定"四个自信"\n2️⃣ 练就过硬本领：努力学习科学文化知识，提升综合素质\n3️⃣ 勇于创新创造：在科技创新、文化创新等领域贡献青年智慧\n4️⃣ 担当时代责任：将个人理想融入国家发展伟业\n\n每一代青年都有自己的际遇和机缘，新时代青年要在奋斗中释放青春激情、追逐青春理想。',
  },
  {
    icon: '🤔',
    title: '如何理解"共同富裕"？',
    desc: '如果你是新时代青年，如何理解共同富裕的时代内涵？',
    aiReply: '共同富裕是社会主义的本质要求，是中国式现代化的重要特征。\n\n📌 核心内涵：不是少数人的富裕，不是整齐划一的平均主义\n📌 实现路径：高质量发展 + 制度完善 + 分配调节\n📌 青年担当：\n  • 积极参与乡村振兴\n  • 投身西部计划等公益事业\n  • 用知识和技能服务社会\n\n共同富裕需要一代代人的接续奋斗，青年一代大有可为。',
  },
];

/* ========== 思政小老师页面 ========== */
function ThoughtTeacher() {
  const [levelIndex, setLevelIndex] = React.useState(0);
  const courses = coursesByLevel[levelIndex] || coursesByLevel[0];

  return (
    <div className="pt-20 pb-10 px-4 min-h-screen page-enter">
      <div className="max-w-5xl mx-auto">
        {/* ====== 页面头部 ====== */}
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">📚</div>
          <h1 className="text-3xl font-bold text-gradient mb-1">思政小老师</h1>
          <p className="text-gray-500 text-sm">AI思政答疑 · 分学段回答 · 时政思辨</p>
        </div>

        {/* ====== 学段导航 ====== */}
        <div className="mb-6">
          <StudyTabs
            tabs={[
              { icon: '🎒', label: '小学启蒙' },
              { icon: '📚', label: '初中认知' },
              { icon: '🧠', label: '高中思辨' },
              { icon: '🎓', label: '大学理论' },
            ]}
            defaultIndex={0}
            onChange={(i) => setLevelIndex(i)}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ====== 左侧：课程卡片区 ====== */}
          <div className="lg:col-span-2 space-y-6">
            {/* 课程列表 */}
            <div>
              <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                <span>📖</span> 思政课程推荐
                <span className="text-xs text-gray-500 font-normal">共 {courses.length} 门课程</span>
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </div>

            {/* 时政思辨互动 - 新入口 */}
            <div>
              <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                <span>💭</span> 时政思辨互动
              </h3>
              <Link to="/shishi"
                className="block mb-3 p-4 rounded-xl border border-red-900/40 bg-gradient-to-br from-red-950/40 to-red-900/20 hover:from-red-950/60 hover:to-red-900/30 transition-all duration-300 group cursor-pointer">
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-2xl">🎯</div>
                  <div>
                    <div className="text-white font-bold text-sm group-hover:text-red-300 transition-colors">十五五规划 · 全功能思辨互动</div>
                    <div className="text-gray-400 text-xs mt-0.5">AI苏格拉底追问 · 云端辩论场 · 知识导读</div>
                  </div>
                  <div className="ml-auto text-red-400 text-xs px-3 py-1 rounded-full border border-red-800/40 group-hover:bg-red-900/30 transition-colors">
                    全新上线 →
                  </div>
                </div>
                <div className="flex gap-2 mt-2">
                  <span className="text-xs px-2 py-0.5 rounded bg-red-900/20 text-red-300 border border-red-800/30">📖 一分钟读懂</span>
                  <span className="text-xs px-2 py-0.5 rounded bg-red-900/20 text-red-300 border border-red-800/30">💡 AI追问</span>
                  <span className="text-xs px-2 py-0.5 rounded bg-red-900/20 text-red-300 border border-red-800/30">🏛 云端辩论</span>
                </div>
              </Link>
              <div className="space-y-3">
                {topics.map((topic, i) => (
                  <TopicCard key={i} {...topic} />
                ))}
              </div>
            </div>
          </div>

          {/* ====== 右侧：成长路线 ====== */}
          <div className="space-y-6">
            <div>
              <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                <span>🌱</span> 学习成长路线
              </h3>
              <Timeline items={growthPath} />
            </div>

            {/* 学习统计 */}
            <div className="glass-card p-4">
              <h4 className="text-white text-sm font-bold mb-3">📊 我的学习</h4>
              <div className="space-y-3">
                {[
                  { label: '已学习课程', value: '12 门', color: '#ef4444' },
                  { label: '累计学习时长', value: '48 小时', color: '#f59e0b' },
                  { label: '完成率', value: '76%', color: '#10b981' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">{item.label}</span>
                    <span className="text-sm font-bold" style={{ color: item.color }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ====== ChatBox（缩小） ====== */}
        <div className="mt-6">
          <h3 className="text-white font-bold mb-3 flex items-center gap-2">
            <span>🤖</span> AI思政答疑助手
          </h3>
          <ChatBox
            agentId="teacher"
            placeholder="输入思政问题，我来解答..."
            themeColor="#ef4444"
            welcomeMsg="同学你好！我是思政小老师 🤗 有什么思政问题想和我探讨吗？"
            compact={true}
          />
        </div>
      </div>
    </div>
  );
}

export default ThoughtTeacher;
