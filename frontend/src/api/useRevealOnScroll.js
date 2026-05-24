import { useEffect, useRef, useState } from 'react';

/**
 * useRevealOnScroll - 滚动到视口时触发显示动画
 * 
 * 用法：
 *   const ref = useRevealOnScroll();
 *   <div ref={ref} className="reveal">内容</div>
 * 
 * 第二个参数：threshold（0-1），元素出现多少比例时触发，默认 0.1
 * 第三个参数：triggerOnce，是否只触发一次，默认 true
 */
export function useRevealOnScroll(threshold = 0.1, triggerOnce = true) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            observer.unobserve(el);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, triggerOnce]);

  return [ref, isVisible];
}

export default useRevealOnScroll;
