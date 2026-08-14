import React, { useState } from 'react';
import StudyTabs from '../components/StudyTabs';
import HistoryCard from '../components/HistoryCard';
import CompareCard from '../components/CompareCard';
import TopicCard from '../components/TopicCard';
import ChatBox from '../components/ChatBox';

/* ========== 历史事件数据 ========== */
const eventsByEra = {
  0: [ // 旧民主主义革命时期
    { icon: '⚓', year: '1840', era: '旧民主主义', title: '鸦片战争', brief: '中国近代史的起点，标志着中国开始沦为半殖民地半封建社会。', detail: '1840年，英国以虎门销烟为借口发动鸦片战争。中国战败，签订《南京条约》，割让香港岛，开放五口通商。从此中国开始沦为半殖民地半封建社会，也开启了中国人民反抗外来侵略的斗争历程。' },
    { icon: '🌊', year: '1851', era: '旧民主主义', title: '太平天国运动', brief: '中国历史上规模最大的农民战争，沉重打击了清朝统治。', detail: '洪秀全领导的太平天国运动历时14年，势力遍及18个省。制定了《天朝田亩制度》，提出"有田同耕，有饭同食"的理想。虽然最终失败，但动摇了清王朝的统治基础。' },
    { icon: '🏭', year: '1860', era: '旧民主主义', title: '洋务运动', brief: '"师夷长技以制夷"，开启中国近代化进程。', detail: '以李鸿章、张之洞为代表的洋务派，主张学习西方先进技术，兴办近代工业和新式学堂。创办江南制造局、福州船政局等，推动了中国近代工业的起步。' },
    { icon: '📰', year: '1898', era: '旧民主主义', title: '戊戌变法', brief: '维新志士救国图存的百日维新，推动了思想启蒙。', detail: '康有为、梁启超等维新派推动光绪皇帝实行变法，在政治、经济、教育等领域推行改革。虽然仅持续103天就被慈禧太后镇压，但极大地促进了国民的思想觉醒。' },
    { icon: '⚔️', year: '1900', era: '旧民主主义', title: '义和团运动', brief: '中国人民反抗帝国主义侵略的爱国运动。', detail: '义和团以"扶清灭洋"为口号，反对帝国主义侵略。虽被八国联军镇压，但展现了中国人民不畏强暴的斗争精神，迫使列强认识到中国人民不可欺。' },
    { icon: '💥', year: '1911', era: '旧民主主义', title: '辛亥革命', brief: '孙中山领导，推翻封建帝制，建立中华民国。', detail: '1911年10月10日，武昌起义爆发，各省响应。辛亥革命推翻了延续两千多年的封建帝制，建立了中华民国，传播了民主共和理念，是中国近代史上一次伟大的资产阶级民主革命。' },
  ],
  1: [ // 新民主主义革命时期
    { icon: '📢', year: '1919', era: '新民主主义', title: '五四运动', brief: '中国新民主主义革命的伟大开端。', detail: '1919年5月4日，北京学生因巴黎和会中国外交失败而发起爱国运动。提出"外争主权，内惩国贼"的口号，促进了马克思主义在中国的传播，标志着中国新民主主义革命的开端。' },
    { icon: '🚩', year: '1921', era: '新民主主义', title: '中国共产党成立', brief: '开天辟地的大事变，中国革命的面貌焕然一新。', detail: '1921年7月23日，中国共产党第一次全国代表大会在上海召开，后转移到浙江嘉兴南湖游船上举行。大会通过了党的第一个纲领，选举了中央领导机构，宣告了中国共产党的正式成立。' },
    { icon: '🏔️', year: '1934', era: '新民主主义', title: '红军长征', brief: '人类历史上的伟大壮举，革命精神的象征。', detail: '1934年10月，中央红军从江西瑞金出发，经过11个省，翻越18座大山，跨过24条大河，行程约二万五千里。长征的胜利，保存了革命力量，铸就了伟大的长征精神。' },
    { icon: '🎊', year: '1949', era: '新民主主义', title: '新中国成立', brief: '中国人民站起来了，中华民族开启新纪元。', detail: '1949年10月1日，毛泽东在天安门城楼上庄严宣告中华人民共和国成立。标志着新民主主义革命的胜利，结束了半殖民地半封建社会的历史，中国人民从此站起来了。' },
  ],
  2: [ // 社会主义革命和建设
    { icon: '🌾', year: '1950', era: '社会主义革命', title: '土地改革', brief: '废除封建土地制度，实现"耕者有其田"。', detail: '1950年6月，中央人民政府颁布《土地改革法》，在全国范围内开展土地改革运动。到1952年底，约3亿无地少地农民分得了约7亿亩土地，彻底废除了封建土地所有制。' },
    { icon: '🏗️', year: '1953', era: '社会主义革命', title: '一五计划', brief: '新中国工业化建设的开端。', detail: '1953-1957年实施第一个五年计划，重点发展重工业。建成了鞍钢、长春一汽等大型项目，奠定了中国工业化的初步基础。工业总产值年均增长18%。' },
    { icon: '🚀', year: '1964', era: '社会主义革命', title: '第一颗原子弹', brief: '"两弹一星"精神的开端，大国崛起的重要标志。', detail: '1964年10月16日，中国第一颗原子弹在新疆罗布泊爆炸成功。这一成就打破了超级大国的核垄断，极大提升了中国的国际地位和国家安全能力。' },
  ],
  3: [ // 改革开放
    { icon: '🔄', year: '1978', era: '改革开放', title: '十一届三中全会', brief: '拨乱反正，开启改革开放的伟大征程。', detail: '1978年12月，党的十一届三中全会召开，确定了解放思想、实事求是的思想路线，作出把党和国家工作中心转移到经济建设上来、实行改革开放的历史性决策。' },
    { icon: '🏙️', year: '1980', era: '改革开放', title: '经济特区设立', brief: '深圳等经济特区成为改革开放的"试验田"。', detail: '1980年，深圳、珠海、汕头、厦门设立经济特区。深圳从一个边陲小镇迅速发展为现代化大都市，创造了举世瞩目的"深圳速度"，成为中国改革开放的缩影。' },
    { icon: '🌐', year: '2001', era: '改革开放', title: '加入WTO', brief: '中国深度融入世界，经济进入快速发展期。', detail: '2001年12月11日，中国正式加入世界贸易组织（WTO）。此后中国经济持续快速增长，GDP从2001年的11万亿元增长到2020年的101万亿元，成为世界第二大经济体。' },
  ],
  4: [ // 新时代
    { icon: '🇨🇳', year: '2012', era: '新时代', title: '进入新时代', brief: '中国特色社会主义进入新时代，迈向强国征程。', detail: '2012年党的十八大以来，中国特色社会主义进入新时代。提出"中国梦"和"两个一百年"奋斗目标，推动构建人类命运共同体，中国在国际舞台上的影响力和话语权不断提升。' },
    { icon: '🎯', year: '2020', era: '新时代', title: '全面建成小康社会', brief: '历史性地解决了绝对贫困问题。', detail: '2020年，中国脱贫攻坚战取得全面胜利，近1亿农村贫困人口全部脱贫。全面建成小康社会目标如期实现，这是中华民族发展史上的重要里程碑。' },
    { icon: '🚀', year: '2022', era: '新时代', title: '中国空间站建成', brief: '中国航天事业迈入新阶段，科技强国梦逐步实现。', detail: '2022年，中国空间站"天宫"基本建成。从"两弹一星"到载人航天，从月球探测到火星探测，中国航天事业的跨越式发展展现了新时代的科技实力。' },
  ],
};

/* ========== 时代对比数据 ========== */
const compareData = [
  { title: 'GDP总量', before: '0.37万亿', after: '126万亿', unit: '元（1978→2023）' },
  { title: '人均GDP', before: '385元', after: '8.94万', unit: '元（1978→2023）' },
  { title: '城镇化率', before: '17.9%', after: '66.2%', unit: '' },
  { title: '贫困人口', before: '7.7亿', after: '0', unit: '贫困发生率 97.5%→0%' },
  { title: '平均寿命', before: '68岁', after: '78.2岁', unit: '' },
  { title: '高等教育毛入学率', before: '1.55%', after: '60.2%', unit: '' },
];

/* ========== 互动问答 ========== */
const quizTopics = [
  {
    icon: '🤔',
    title: '五四运动为什么影响中国青年？',
    desc: '100多年前的五四运动，对今天的青年有什么启发？',
    aiReply: '五四运动深刻影响了中国青年的精神面貌：\n\n1️⃣ 激发了爱国热情：青年学生率先站出来为国家命运奔走呼号\n2️⃣ 传播了新思想：马克思主义在中国广泛传播\n3️⃣ 开创了青年运动先河：中国青年开始以独立姿态登上历史舞台\n\n五四精神的核心是"爱国、进步、民主、科学"。今天，新时代青年要继承五四精神，把个人理想融入国家发展伟业。',
  },
  {
    icon: '💪',
    title: '长征精神对我们有什么启示？',
    desc: '红军长征虽已过去近90年，但其精神价值历久弥新。',
    aiReply: '长征精神的核心内涵和对当代的启示：\n\n📌 坚定信念：在极端困难条件下不放弃理想信念\n📌 艰苦奋斗：没有路就走出路，没有条件就创造条件\n📌 团结协作：顾全大局，紧密团结\n📌 依靠人民：人民群众是力量之源\n\n今天，我们面对的各种困难和挑战，同样需要长征精神。每一代人都有自己的"长征路"，要走好我们这一代人的长征路！',
  },
];

/* ========== 红色时光机页面 ========== */
function RedTimeMachine() {
  const [eraIndex, setEraIndex] = useState(0);
  const events = eventsByEra[eraIndex] || eventsByEra[0];

  const eraNames = [
    { icon: '📜', label: '旧民主主义' },
    { icon: '🚩', label: '新民主主义' },
    { icon: '🏗️', label: '社会主义革命' },
    { icon: '🔄', label: '改革开放' },
    { icon: '🇨🇳', label: '新时代' },
  ];

  return (
    <div className="pt-20 pb-10 px-4 min-h-screen page-enter">
      <div className="max-w-5xl mx-auto">
        {/* ====== 页面头部 ====== */}
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">⭐</div>
          <h1 className="text-3xl font-bold text-gradient-gold mb-1">红色时光机</h1>
          <p className="text-gray-500 text-sm">AI英模对话 · 红色故事库 · 沉浸式体验</p>
        </div>

        {/* ====== 历史时期导航 ====== */}
        <div className="mb-6">
          <StudyTabs tabs={eraNames} defaultIndex={0} onChange={(i) => setEraIndex(i)} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ====== 左侧：历史事件列表 ====== */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-gray-800 font-bold mb-3 flex items-center gap-2">
                <span>📜</span> 历史事件
                <span className="text-xs text-gray-500 font-normal">共 {events.length} 个事件</span>
              </h3>
              <div className="space-y-3">
                {events.map((evt, i) => (
                  <HistoryCard key={i} event={evt} />
                ))}
              </div>
            </div>

            {/* 互动问答 */}
            <div>
              <h3 className="text-gray-800 font-bold mb-3 flex items-center gap-2">
                <span>💬</span> 历史互动问答
              </h3>
              <div className="space-y-3">
                {quizTopics.map((topic, i) => (
                  <TopicCard key={i} {...topic} />
                ))}
              </div>
            </div>
          </div>

          {/* ====== 右侧：时代对比 ====== */}
          <div className="space-y-6">
            <div>
              <h3 className="text-gray-800 font-bold mb-3 flex items-center gap-2">
                <span>📊</span> 时代发展对比
              </h3>
              <div className="space-y-3">
                {compareData.slice(0, 4).map((item, i) => (
                  <CompareCard key={i} {...item} />
                ))}
              </div>
            </div>

            {/* 关键数据 */}
            <div className="glass-card p-4">
              <h4 className="text-gray-800 text-sm font-bold mb-3">📈 关键数据</h4>
              <div className="space-y-3">
                {compareData.slice(4).map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">{item.title}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-red-400">{item.before}</span>
                      <span className="text-xs text-gray-600">→</span>
                      <span className="text-xs text-green-400 font-bold">{item.after}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 历史时期总结 */}
            <div className="glass-card p-4 bg-gradient-to-br from-yellow-900/20 to-yellow-800/10 border-yellow-500/20">
              <h4 className="text-yellow-400 text-sm font-bold mb-2">💡 历史启示</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                从1840年到今天，中华民族经历了从站起来、富起来到强起来的伟大飞跃。历史证明：只有在中国共产党领导下，坚持社会主义道路，才能实现中华民族伟大复兴。
              </p>
            </div>
          </div>
        </div>

        {/* ====== ChatBox ====== */}
        <div className="mt-6">
          <h3 className="text-gray-800 font-bold mb-3 flex items-center gap-2">
            <span>🤖</span> AI历史讲解助手
          </h3>
          <ChatBox
            agentId="redtime"
            placeholder="输入你想了解的红色历史..."
            themeColor="#f59e0b"
            welcomeMsg="欢迎登上红色时光机 🚀 我是向导红宝，想听哪段历史故事？"
            compact={true}
          />
        </div>
      </div>
    </div>
  );
}

export default RedTimeMachine;
