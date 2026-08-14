import React, { useState, useRef, useEffect } from 'react';

/* ========== 背景音乐组件（放在首页使用） ========== */
// 使用全局单例 Audio，确保只有一个音乐实例
let globalAudio = null;

function getAudio() {
  if (!globalAudio) {
    globalAudio = new Audio('/bgm.mp4');
    globalAudio.loop = true;
    globalAudio.volume = 0.15; // 音量降低到15%
  }
  return globalAudio;
}

function BgmControl() {
  const [playing, setPlaying] = useState(false);
  const [userClicked, setUserClicked] = useState(false);
  const inited = useRef(false);

  // 首次点击时自动播放
  useEffect(() => {
    const handleFirstClick = () => {
      if (!inited.current) {
        inited.current = true;
        const audio = getAudio();
        audio.play().then(() => {
          setPlaying(true);
        }).catch(() => {});
      }
    };

    document.addEventListener('click', handleFirstClick, { once: true });
    return () => document.removeEventListener('click', handleFirstClick);
  }, []);

  // 切换播放/暂停
  const togglePlay = (e) => {
    e.stopPropagation();
    setUserClicked(true);

    const audio = getAudio();

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => {
        setPlaying(true);
      }).catch((err) => {
        console.log('播放失败:', err);
      });
    }
  };

  return (
    <button
      onClick={togglePlay}
      className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all
                 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-red-500/30"
    >
      <span className="text-lg">{playing ? '🔊' : '🔇'}</span>
      <span className="text-gray-300">{playing ? '暂停背景音乐' : '播放背景音乐'}</span>
    </button>
  );
}

export default BgmControl;
export { getAudio };