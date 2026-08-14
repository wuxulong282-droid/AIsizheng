import React, { useState } from 'react';
import StudyTabs from '../components/StudyTabs';
import WorkflowSteps from '../components/WorkflowSteps';
import TemplateCard from '../components/TemplateCard';
import CaseCard from '../components/CaseCard';
import ChatBox from '../components/ChatBox';

/* ========== 工作流步骤 ========== */
const workflowSteps = [
  { label: '正在分析主题...', duration: 1200 },
  { label: '正在制定教学目标...', duration: 1500 },
  { label: '正在设计教学过程...', duration: 1800 },
  { label: '正在生成互动环节...', duration: 1400 },
  { label: '正在整理PPT提纲...', duration: 1000 },
  { label: '✅ 教案生成完成！', duration: 800 },
];

/* ========== 教案模板数据 ========== */
const templateData = {
  goals: {
    icon: '🎯',
    title: '教学目标',
    content: [
      '知识目标：理解社会主义核心价值观的基本内涵',
      '能力目标：培养运用理论知识分析社会现象的能力',
      '情感目标：增强对社会主义核心价值观的认同感',
      '素养目标：提升公民意识和家国情怀',
    ],
  },
  process: {
    icon: '📋',
    title: '教学过程（40分钟）',
    content: [
      '导入环节（5分钟）：情境创设，播放相关视频素材',
      '讲授环节（15分钟）：核心概念讲解，理论联系实际',
      '互动环节（10分钟）：小组讨论或角色扮演活动',
      '实践环节（7分钟）：课堂练习或情景模拟',
      '总结升华（3分钟）：知识梳理，价值引领',
    ],
  },
  activity: {
    icon: '🎮',
    title: '互动游戏设计',
    content: [
      '游戏名称："价值观连连看"',
      '玩法：将12个核心价值观与对应场景配对',
      '时长：8-10分钟',
      '道具：卡片、计分板',
      '目标：在游戏中加深对价值观的理解',
    ],
  },
  ppt: {
    icon: '📊',
    title: 'PPT提纲',
    content: [
      '封面页：课题名称 + 学段信息',
      '导入页：情境图片/视频 + 引导问题',
      '知识点页：核心概念 + 案例分析',
      '互动页：讨论题目 + 活动说明',
      '总结页：知识框架图 + 课后思考',
      '延伸页：推荐阅读 / 实践任务',
    ],
  },
};

/* ========== 实践案例 ========== */
const cases = [
  { icon: '🏫', title: '乡村小学爱国主题班会', desc: '为贵州某乡村小学设计的"我爱我的祖国"主题班会方案，结合当地红色资源，采用互动游戏和故事分享形式。', tags: ['班会案例', '乡村教育', '爱国主义'], color: '#ef4444' },
  { icon: '🤝', title: '社区环保志愿活动策划', desc: '面向初中生的社区环保志愿活动方案，包括垃圾分类宣传、社区清洁行动和环保创意作品展。', tags: ['志愿活动', '环保', '社会实践'], color: '#10b981' },
  { icon: '📚', title: '线上公益阅读课程', desc: '面向偏远地区小学生的线上阅读陪伴课程，每周一次，志愿者通过视频带领学生阅读红色经典。', tags: ['公益课程', '线上教学', '阅读'], color: '#3b82f6' },
  { icon: '🎨', title: '传统文化进校园活动', desc: '以"非遗进校园"为主题的系列文化活动方案，包括剪纸、书法、传统节日体验等。', tags: ['文化活动', '传统文化', '校园活动'], color: '#f59e0b' },
];

/* ========== 双线益学坊页面 ========== */
function EduWorkshop() {
  const [modeIndex, setModeIndex] = useState(0);
  const [workflowDone, setWorkflowDone] = useState(false);
  const [showTemplate, setShowTemplate] = useState(false);

  const handleWorkflowComplete = () => {
    setWorkflowDone(true);
    setShowTemplate(true);
  };

  const handleReset = () => {
    setWorkflowDone(false);
    setShowTemplate(false);
  };

  return (
    <div className="pt-20 pb-10 px-4 min-h-screen page-enter">
      <div className="max-w-5xl mx-auto">
        {/* ====== 页面头部 ====== */}
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">🎓</div>
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600 mb-1">
            双线益学坊
          </h1>
          <p className="text-gray-500 text-sm">AI教案生成 · 公益课程 · 志愿活动</p>
        </div>

        {/* ====== 功能导航 ====== */}
        <div className="mb-6">
          <StudyTabs
            tabs={[
              { icon: '📝', label: '教案生成' },
              { icon: '🎯', label: '活动策划' },
              { icon: '📚', label: '课程设计' },
              { icon: '💡', label: '案例分析' },
            ]}
            defaultIndex={0}
            onChange={(i) => { setModeIndex(i); handleReset(); }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ====== 左侧：工作流 + 教案 ====== */}
          <div className="lg:col-span-2 space-y-6">
            {/* 工作流 */}
            {!workflowDone ? (
              <div>
                <h3 className="text-gray-800 font-bold mb-3 flex items-center gap-2">
                  <span>⚙️</span> AI 智能生成
                </h3>
                <WorkflowSteps steps={workflowSteps} onComplete={handleWorkflowComplete} />
              </div>
            ) : (
              <button
                onClick={handleReset}
                className="w-full text-xs px-3 py-2 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30
                           hover:bg-blue-600/30 transition-all mb-3"
              >
                🔄 重新生成新教案
              </button>
            )}

            {/* 教案展示（生成后显示） */}
            {showTemplate && (
              <>
                <div className="glass-card p-4 bg-gradient-to-br from-blue-900/20 to-blue-800/10 border-blue-500/20">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-gray-800 font-bold flex items-center gap-2">
                      <span>📖</span> 社会主义核心价值观 · 主题教案
                    </h3>
                    <span className="text-xs px-2 py-1 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30">
                      🎒 适用学段：初中
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mb-1">
                    <span>生成时间：2024年5月23日</span>
                    <span className="ml-3">预估时长：40分钟</span>
                    <span className="ml-3">难度：★★☆☆☆</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <TemplateCard {...templateData.goals} />
                  <TemplateCard {...templateData.process} />
                  <TemplateCard {...templateData.activity} />
                  <TemplateCard {...templateData.ppt} />
                </div>

                {/* 操作区 */}
                <div className="flex flex-wrap gap-2">
                  <button className="text-xs px-3 py-2 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:bg-blue-600/30 transition-all">
                    ✏️ 编辑教案
                  </button>
                  <button className="text-xs px-3 py-2 rounded-lg bg-green-600/20 text-green-400 border border-green-500/30 hover:bg-green-600/30 transition-all">
                    💾 保存教案
                  </button>
                  <button className="text-xs px-3 py-2 rounded-lg bg-purple-600/20 text-purple-400 border border-purple-500/30 hover:bg-purple-600/30 transition-all">
                    🤖 AI继续优化
                  </button>
                  <button className="text-xs px-3 py-2 rounded-lg bg-yellow-600/20 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-600/30 transition-all">
                    📄 导出Word
                  </button>
                </div>
              </>
            )}
          </div>

          {/* ====== 右侧：案例区 ====== */}
          <div className="space-y-6">
            <div>
              <h3 className="text-gray-800 font-bold mb-3 flex items-center gap-2">
                <span>💡</span> 实践案例库
              </h3>
              <div className="space-y-3">
                {cases.map((c, i) => (
                  <CaseCard key={i} {...c} />
                ))}
              </div>
            </div>

            {/* 快捷提示 */}
            <div className="glass-card p-4 bg-gradient-to-br from-blue-900/20 to-indigo-800/10 border-blue-500/20">
              <h4 className="text-blue-400 text-sm font-bold mb-2">💡 快捷指令</h4>
              <div className="space-y-2">
                {[
                  '生成一节小学思政课教案',
                  '设计一个社区志愿活动方案',
                  '推荐适合乡村学校的公益课程',
                  '设计一堂爱国主义主题班会',
                ].map((item, i) => (
                  <p key={i} className="text-xs text-gray-400 cursor-pointer hover:text-blue-300 transition-colors">
                    {i + 1}. {item}
                  </p>
                ))}
              </div>
            </div>

            {/* 数据统计 */}
            <div className="glass-card p-4">
              <h4 className="text-gray-800 text-sm font-bold mb-3">📊 平台数据</h4>
              <div className="space-y-2">
                {[
                  { label: '已生成教案', value: '1,286 份', color: '#ef4444' },
                  { label: '公益课程', value: '156 门', color: '#10b981' },
                  { label: '志愿活动', value: '268 次', color: '#f59e0b' },
                  { label: '服务学校', value: '36 所', color: '#3b82f6' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">{item.label}</span>
                    <span className="text-xs font-bold" style={{ color: item.color }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ====== ChatBox ====== */}
        <div className="mt-6">
          <h3 className="text-gray-800 font-bold mb-3 flex items-center gap-2">
            <span>🤖</span> AI课程助手
          </h3>
          <ChatBox
            agentId="eduworkshop"
            placeholder="输入你想设计的教案或方案..."
            themeColor="#3b82f6"
            welcomeMsg="你好！我是益老师 🎓 需要帮你设计教案、活动方案还是实践报告？"
            compact={true}
          />
        </div>
      </div>
    </div>
  );
}

export default EduWorkshop;
