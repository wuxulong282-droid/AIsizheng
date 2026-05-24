import { useState, useEffect, useRef } from 'react';

/**
 * useCountUp - 数字跳动动画
 * 
 * 用法：
 *   const count = useCountUp(12846, 2000);
 *   <span>{count}</span>
 * 
 * 第一个参数：目标数值
 * 第二个参数：动画时长（毫秒）
 */
export function useCountUp(target, duration = 1500, startOnMount = false) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(startOnMount);
  const ref = useRef(null);

  // 支持 IntersectionObserver 自动触发
  useEffect(() => {
    if (startOnMount || !ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [startOnMount]);

  // 数字跳动
  useEffect(() => {
    if (!started) return;

    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOut 缓动
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [target, duration, started]);

  return [count, ref];
}

export default useCountUp;
