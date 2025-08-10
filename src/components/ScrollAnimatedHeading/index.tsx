import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface ScrollAnimatedHeadingProps {
  /** 显示的文本内容 */
  text: string;
  /** 初始字体大小 */
  initialFontSize?: string;
  /** 最终字体大小 */
  finalFontSize?: string;
  /** 初始透明度 */
  initialOpacity?: number;
  /** 最终透明度 */
  finalOpacity?: number;
  /** 向上移动的距离 */
  yOffset?: number;
  /** 滚动开始触发点 */
  scrollStart?: string;
  /** 滚动结束触发点 */
  scrollEnd?: string;
  /** 额外的CSS类名 */
  className?: string;
  /** 额外的样式 */
  style?: React.CSSProperties;
}

const ScrollAnimatedHeading: React.FC<ScrollAnimatedHeadingProps> = ({
  text,
  initialFontSize = '300px',
  finalFontSize = '30px',
  initialOpacity = 0,
  finalOpacity = 1,
  yOffset = -100,
  scrollStart = 'top bottom',
  scrollEnd = 'bottom bottom',
  className = '',
  style = {}
}) => {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // 注册ScrollTrigger插件
    gsap.registerPlugin(ScrollTrigger);

    if (headingRef.current) {
      // 创建动画
      gsap.to(headingRef.current, {
        y: yOffset,
        fontSize: finalFontSize,
        opacity: finalOpacity,
        scrollTrigger: {
          trigger: headingRef.current,
          start: scrollStart,
          end: scrollEnd,
          scrub: true,
          markers: false,
        },
      });
    }

    // 组件卸载时清除动画
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [yOffset, finalFontSize, finalOpacity, scrollStart, scrollEnd]);

  // 合并初始样式和用户提供的样式
  const mergedStyle = {
    fontSize: initialFontSize,
    opacity: initialOpacity,
    ...style
  };

  // 合并类名
  const mergedClassName = `text-white ${className}`.trim();

  return (
    <>
      <h1
        ref={headingRef}
        className={mergedClassName}
        style={mergedStyle}
      >
        {text}
      </h1>
    </>
  );
};

export default ScrollAnimatedHeading;