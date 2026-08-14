import React, { useState } from 'react';

/* ========== 心理测试/成长测试卡片 ========== */
function QuizCard({ title, icon, questions }) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  const handleAnswer = (qIndex, value) => {
    const newAnswers = { ...answers, [qIndex]: value };
    setAnswers(newAnswers);

    if (qIndex < questions.length - 1) {
      setCurrent(qIndex + 1);
    } else {
      setFinished(true);
    }
  };

  const reset = () => {
    setCurrent(0);
    setAnswers({});
    setFinished(false);
  };

  // 简单评分
  const totalScore = Object.values(answers).reduce((sum, v) => sum + v, 0);
  const maxScore = questions.length * 5;

  const getResult = () => {
    const ratio = totalScore / maxScore;
    if (ratio < 0.3) return { level: '轻松', desc: '你的心态很好，继续保持！', color: '#10b981' };
    if (ratio < 0.5) return { level: '适中', desc: '有一些压力，注意适当调节哦', color: '#f59e0b' };
    if (ratio < 0.7) return { level: '偏大', desc: '压力不小，建议找朋友或老师聊聊', color: '#f97316' };
    return { level: '较大', desc: '建议关注自己的心理健康，寻求专业帮助', color: '#ef4444' };
  };

  if (finished) {
    const result = getResult();
    return (
      <div className="glass-card p-4">
        <div className="text-center">
          <div className="text-3xl mb-2">{icon}</div>
          <h4 className="text-gray-800 text-sm font-bold mb-1">{title}</h4>
          <div className="my-3">
            <div className="text-2xl font-bold" style={{ color: result.color }}>{result.level}</div>
            <p className="text-xs text-gray-400 mt-1">{result.desc}</p>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-2">
            <div className="h-full rounded-full transition-all" style={{ width: `${(totalScore / maxScore) * 100}%`, background: result.color }} />
          </div>
          <p className="text-xs text-gray-500 mb-3">得分：{totalScore}/{maxScore}</p>
          <button onClick={reset} className="text-xs px-3 py-1.5 rounded-lg bg-green-600/20 text-green-400 border border-green-500/30 hover:bg-green-600/30 transition-all">
            重新测试
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">{icon}</span>
        <h4 className="text-gray-800 text-sm font-bold">{title}</h4>
        <span className="text-xs text-gray-500 ml-auto">{current + 1}/{questions.length}</span>
      </div>

      <p className="text-gray-800 text-sm mb-3">{questions[current]?.text}</p>

      <div className="space-y-2">
        {questions[current]?.options.map((opt, i) => (
            <button
                key={i}
                onClick={() => handleAnswer(current, opt.value)}
                className="w-full text-left text-xs px-3 py-2 rounded-lg bg-white/5 border border-white/10
             hover:bg-green-600/20 hover:border-green-500/30 text-gray-700
             hover:text-gray-900 transition-all"
            >
              {opt.label}
            </button>
        ))}
      </div>
    </div>
  );
}

export default QuizCard;
