import React, { useState, useEffect } from 'react';

/* ========== AI工作流步骤动画 ========== */
function WorkflowSteps({ steps, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep >= steps.length) return;

    const timer = setTimeout(() => {
      setCurrentStep((prev) => {
        const next = prev + 1;
        if (next >= steps.length && onComplete) {
          setTimeout(() => onComplete(), 500);
        }
        return next;
      });
    }, steps[currentStep]?.duration || 1500);

    return () => clearTimeout(timer);
  }, [currentStep, steps, onComplete]);

  const reset = () => {
    setCurrentStep(0);
  };

  return (
    <div className="glass-card p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">⚙️</span>
        <h4 className="text-gray-800 text-sm font-bold">AI 工作流</h4>
        <span className="text-xs text-gray-500 ml-auto">
          {currentStep >= steps.length ? '已完成' : `${currentStep + 1}/${steps.length}`}
        </span>
      </div>

      <div className="space-y-2">
        {steps.map((step, i) => {
          const isActive = i === currentStep;
          const isDone = i < currentStep;

          return (
            <div
              key={i}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 ${
                isActive
                  ? 'bg-blue-600/15 border border-blue-500/30'
                  : isDone
                    ? 'bg-green-600/10 border border-green-500/20'
                    : 'bg-white/5 border border-white/5 opacity-40'
              }`}
            >
              {/* 状态图标 */}
              <div className="w-5 h-5 flex items-center justify-center shrink-0">
                {isDone ? (
                  <span className="text-green-400 text-sm">✅</span>
                ) : isActive ? (
                  <span className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                ) : (
                  <span className="w-2.5 h-2.5 bg-white/20 rounded-full" />
                )}
              </div>

              {/* 步骤内容 */}
              <span className={`text-xs ${
                isActive ? 'text-blue-300 font-bold' : isDone ? 'text-green-300' : 'text-gray-500'
              }`}>
                {step.label}
              </span>

              {/* 进度 */}
              {isActive && (
                <div className="ml-auto w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-400 rounded-full animate-[progress_1.5s_ease-in-out]" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {currentStep >= steps.length && (
        <button
          onClick={reset}
          className="mt-3 w-full text-xs px-3 py-2 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30
                     hover:bg-blue-600/30 transition-all"
        >
          🔄 重新生成
        </button>
      )}
    </div>
  );
}

export default WorkflowSteps;
