import React, { useState } from 'react';
import StudyTabs from '../components/StudyTabs';
import KnowledgeCard from '../components/KnowledgeCard';
import QuizCard from '../components/QuizCard';
import ChatBox from '../components/ChatBox';

/* ========== 心理知识库 ========== */
const knowledgeByStage = {
  0: { // 小学
    title: '小学阶段',
    items: [
      { icon: '😊', title: '认识自己的情绪', desc: '学会识别喜怒哀惧四种基本情绪', tips: ['每天问自己"今天我是什么心情？"', '用表情图画表达自己的感受', '学会说"我感到...因为..."'] },
      { icon: '👫', title: '交朋友的小技巧', desc: '学会主动交往，培养友谊', tips: ['微笑是最好的见面礼', '学会分享和轮流', '说"谢谢"和"对不起"'] },
      { icon: '📝', title: '专注力小训练', desc: '提升注意力，学习更高效', tips: ['番茄钟法：学25分钟休息5分钟', '一次只做一件事', '整理书桌减少干扰'] },
    ],
  },
  1: { // 初中
    title: '初中阶段',
    items: [
      { icon: '🌊', title: '应对学习压力', desc: '压力不是敌人，学会与压力共舞', tips: ['制定合理的学习计划', '运动是最好的减压方式', '和父母老师多沟通'] },
      { icon: '🪞', title: '认识自我', desc: '青春期的自我认知和认同', tips: ['每个人都有独特价值', '不要和别人盲目比较', '写下自己的三个优点'] },
      { icon: '📱', title: '合理使用手机', desc: '数字时代的自控力培养', tips: ['设定每日使用时长', '学习时手机放远处', '培养一个线下爱好'] },
    ],
  },
  2: { // 高中
    title: '高中阶段',
    items: [
      { icon: '🎯', title: '目标与规划', desc: '明确目标，规划人生方向', tips: ['设定SMART目标', '分解大目标为小步骤', '定期复盘调整'] },
      { icon: '😰', title: '考试焦虑应对', desc: '把焦虑转化为动力', tips: ['充分准备是最好的解药', '深呼吸放松法', '考后不纠结，向前看'] },
      { icon: '🤝', title: '人际关系', desc: '建立健康的同学和师生关系', tips: ['换位思考理解他人', '学会表达和倾听', '遇到矛盾冷静处理'] },
    ],
  },
  3: { // 大学
    title: '大学阶段',
    items: [
      { icon: '🧭', title: '生涯规划', desc: '从校园到职场的心理准备', tips: ['探索自己的兴趣和优势', '多实习多实践', '培养终身学习能力'] },
      { icon: '❤️', title: '恋爱与情感', desc: '健康的恋爱观和情感处理', tips: ['爱别人先爱自己', '尊重彼此独立空间', '失恋是成长的一部分'] },
      { icon: '💪', title: '抗挫折能力', desc: '在失败中汲取力量', tips: ['失败不是终点而是起点', '从每次挫折中学习', '保持成长型思维'] },
    ],
  },
};

/* ========== 成长测试题库 ========== */
const stressQuiz = {
  icon: '📊',
  title: '压力指数小测试',
  questions: [
    { text: '最近一周，你感觉睡眠质量如何？', options: [
      { label: '😊 很好，睡得很香', value: 1 },
      { label: '🙂 还不错', value: 2 },
      { label: '😐 偶尔失眠', value: 3 },
      { label: '😔 经常睡不着', value: 4 },
      { label: '😢 严重失眠', value: 5 },
    ]},
    { text: '你感觉学习/工作压力大吗？', options: [
      { label: '😊 轻松应对', value: 1 },
      { label: '🙂 压力适中', value: 2 },
      { label: '😐 有些吃力', value: 3 },
      { label: '😔 压力很大', value: 4 },
      { label: '😢 难以承受', value: 5 },
    ]},
    { text: '你最近和身边的人关系如何？', options: [
      { label: '😊 非常融洽', value: 1 },
      { label: '🙂 比较好', value: 2 },
      { label: '😐 一般般', value: 3 },
      { label: '😔 有些矛盾', value: 4 },
      { label: '😢 很糟糕', value: 5 },
    ]},
    { text: '你对自己的情绪调节能力满意吗？', options: [
      { label: '😊 非常满意', value: 1 },
      { label: '🙂 比较满意', value: 2 },
      { label: '😐 一般', value: 3 },
      { label: '😔 不太会调节', value: 4 },
      { label: '😢 完全不会', value: 5 },
    ]},
    { text: '你最近是否有持续的兴趣和动力？', options: [
      { label: '😊 充满动力', value: 1 },
      { label: '🙂 有动力', value: 2 },
      { label: '😐 一般般', value: 3 },
      { label: '😔 缺乏动力', value: 4 },
      { label: '😢 什么都不想做', value: 5 },
    ]},
  ],
};

/* ========== AI成长建议 ========== */
const dailyAdvice = [
  { icon: '🌿', title: '今日正念练习', content: '花3分钟深呼吸，感受此刻的平静。吸气4秒，屏住4秒，呼气6秒。重复5次。' },
  { icon: '✍️', title: '感恩三件事', content: '写下今天让你感到开心的三件小事。感恩能显著提升幸福感。' },
  { icon: '🚶', title: '动起来', content: '起身走一走，看看窗外的风景。短暂的休息能提高效率。' },
  { icon: '📝', title: '情绪日记', content: '记录下今天的情绪变化。了解自己的情绪模式是管理情绪的第一步。' },
];

/* ========== 情绪选择 ========== */
const emotions = [
  { icon: '😊', label: '开心', color: '#10b981', bg: 'bg-green-600/10', border: 'border-green-500/30' },
  { icon: '😢', label: '难过', color: '#3b82f6', bg: 'bg-blue-600/10', border: 'border-blue-500/30' },
  { icon: '😡', label: '生气', color: '#ef4444', bg: 'bg-red-600/10', border: 'border-red-500/30' },
  { icon: '😞', label: '低落', color: '#8b5cf6', bg: 'bg-purple-600/10', border: 'border-purple-500/30' },
  { icon: '😰', label: '焦虑', color: '#f59e0b', bg: 'bg-yellow-600/10', border: 'border-yellow-500/30' },
  { icon: '💪', label: '需要鼓励', color: '#ec4899', bg: 'bg-pink-600/10', border: 'border-pink-500/30' },
];

/* ========== 青听小树洞页面 ========== */
function TreeHole() {
  const [stageIndex, setStageIndex] = useState(0);
  const [selectedEmotion, setSelectedEmotion] = useState(null);

  const stage = knowledgeByStage[stageIndex] || knowledgeByStage[0];

  return (
    <div className="pt-20 pb-10 px-4 min-h-screen page-enter">
      <div className="max-w-5xl mx-auto">
        {/* ====== 页面头部 ====== */}
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">🌱</div>
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 mb-1">
            青听小树洞
          </h1>
          <p className="text-gray-500 text-sm">情绪倾诉 · AI陪伴 · 温暖守护</p>
        </div>

        {/* ====== 学段导航 ====== */}
        <div className="mb-6">
          <StudyTabs
            tabs={[
              { icon: '🎒', label: '小学' },
              { icon: '📚', label: '初中' },
              { icon: '🧠', label: '高中' },
              { icon: '🎓', label: '大学' },
            ]}
            defaultIndex={0}
            onChange={(i) => setStageIndex(i)}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ====== 左侧：主要内容区 ====== */}
          <div className="lg:col-span-2 space-y-6">
            {/* 情绪选择 */}
            <div>
              <h3 className="text-gray-800 font-bold mb-3 flex items-center gap-2">
                <span>💚</span> 你今天心情怎么样？
              </h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                {emotions.map((emo, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedEmotion(selectedEmotion === i ? null : i)}
                    className={`p-3 rounded-xl text-center transition-all ${
                      selectedEmotion === i
                        ? `${emo.bg} ${emo.border} border`
                        : 'bg-white/5 border border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="text-2xl mb-1">{emo.icon}</div>
                    <div className="text-xs text-gray-400">{emo.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 心理成长知识库 */}
            <div>
              <h3 className="text-gray-800 font-bold mb-3 flex items-center gap-2">
                <span>📖</span> 心理成长知识库
                <span className="text-xs text-gray-500 font-normal">· {stage.title}</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {stage.items.map((item, i) => (
                  <KnowledgeCard key={i} {...item} />
                ))}
              </div>
            </div>

            {/* AI成长建议 */}
            <div>
              <h3 className="text-gray-800 font-bold mb-3 flex items-center gap-2">
                <span>💡</span> AI成长建议
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {dailyAdvice.map((item, i) => (
                  <div key={i} className="glass-card p-3 hover:border-green-500/30 transition-all">
                    <div className="flex items-start gap-2">
                      <span className="text-lg shrink-0">{item.icon}</span>
                      <div>
                        <h4 className="text-gray-800 text-xs font-bold mb-1">{item.title}</h4>
                        <p className="text-xs text-gray-400 leading-relaxed">{item.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ====== 右侧：测试 + 提示 ====== */}
          <div className="space-y-6">
            {/* 成长测试 */}
            <QuizCard {...stressQuiz} />

            {/* 安全提示 */}
            <div className="glass-card p-4 bg-gradient-to-br from-green-900/20 to-green-800/10 border-green-500/20">
              <h4 className="text-green-400 text-sm font-bold mb-2 flex items-center gap-2">
                <span>🛡️</span> 温暖守护
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                这里是安全、温暖的空间。<br />
                你的每一句话都会被认真倾听。<br /><br />
                💚 全国24小时心理援助热线：010-82951332<br />
                💚 青少年服务热线：12355
              </p>
            </div>

            {/* 本周建议 */}
            <div className="glass-card p-4">
              <h4 className="text-gray-800 text-sm font-bold mb-3 flex items-center gap-2">
                <span>🌟</span> 本周成长小目标
              </h4>
              <div className="space-y-2">
                {[
                  '每天记录一件开心的事',
                  '运动至少3次',
                  '和一位朋友深入聊天',
                ].map((item, i) => (
                  <label key={i} className="flex items-center gap-2 text-xs text-gray-400 cursor-pointer">
                    <input type="checkbox" className="accent-green-500" />
                    {item}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ====== ChatBox ====== */}
        <div className="mt-6">
          <h3 className="text-gray-800 font-bold mb-3 flex items-center gap-2">
            <span>🤖</span> 和小树洞聊天
          </h3>
          <ChatBox
            agentId="treehole"
            placeholder="说说你的心里话，我在这里听..."
            themeColor="#10b981"
            welcomeMsg="你好，我是小青 🌱 谢谢你愿意和我分享，想聊聊什么都可以 ~"
            compact={true}
          />
        </div>
      </div>
    </div>
  );
}

export default TreeHole;
