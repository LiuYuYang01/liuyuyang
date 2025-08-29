import React, { useState, useEffect, useRef } from 'react';
import './index.css';

import Image1 from './assets/images/1.png';
import Image2 from './assets/images/2.png';
import Image3 from './assets/images/3.png';
import Image4 from './assets/images/4.png';
import Image5 from './assets/images/5.png';
import Image6 from './assets/images/6.png';

interface SwiperItem {
  id: number;
  src: string;
  title: string;
}

const Swiper: React.FC = () => {
  // 定义图片数据
  const swiperItems: SwiperItem[] = [
    { id: 1, src: Image1, title: 'One click triple connection' },
    { id: 2, src: Image2, title: 'One click triple connection' },
    { id: 3, src: Image3, title: 'One click triple connection' },
    { id: 4, src: Image4, title: 'One click triple connection' },
    { id: 5, src: Image5, title: 'One click triple connection' },
    { id: 6, src: Image6, title: 'One click triple connection' },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 自动滚动
  useEffect(() => {
    if (!isHovering) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex(prevIndex => (prevIndex + 1) % swiperItems.length);
      }, 3000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isHovering, swiperItems.length]);

  // 处理手动切换
  const handlePrev = () => {
    setCurrentIndex(prevIndex => 
      prevIndex === 0 ? swiperItems.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex(prevIndex => (prevIndex + 1) % swiperItems.length);
  };

  // 复制数组以实现无缝滚动效果
  const duplicatedItems = [...swiperItems, ...swiperItems];

  return (
    <div className="swiper-container">
      <div 
        className="banner"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div 
          className="img-wrapper"
          ref={containerRef}
          style={{
            transform: `translateX(-${currentIndex * (25 + 1.78)}vw)`,
            transition: isHovering ? 'none' : 'transform 0.5s ease'
          }}
        >
          {duplicatedItems.map((item, index) => (
            <div className="img-box" key={`${item.id}-${index}`}>
              <div className="info">
                <h3>{item.title}</h3>
              </div>
              <img src={item.src} alt={item.title} />
            </div>
          ))}
        </div>
      </div>
      
      <div className="btn-group">
        <button className="last btn" onClick={handlePrev}>
          <svg 
            className="icon left" 
            viewBox="0 0 1024 1024" 
            width="128" 
            height="128"
          >
            <path d="M862.485 481.154H234.126l203.3-203.3c12.497-12.497 12.497-32.758 0-45.255s-32.758-12.497-45.255 0L135.397 489.373c-12.497 12.497-12.497 32.758 0 45.254l256.774 256.775c6.249 6.248 14.438 9.372 22.627 9.372s16.379-3.124 22.627-9.372c12.497-12.497 12.497-32.759 0-45.255l-203.3-203.301h628.36c17.036 0 30.846-13.81 30.846-30.846s-13.81-30.846-30.846-30.846z" />
          </svg>
        </button>
        <button className="next btn" onClick={handleNext}>
          <svg 
            className="icon right" 
            viewBox="0 0 1024 1024" 
            width="128" 
            height="128"
          >
            <path d="M862.485 481.154H234.126l203.3-203.3c12.497-12.497 12.497-32.758 0-45.255s-32.758-12.497-45.255 0L135.397 489.373c-12.497 12.497-12.497 32.758 0 45.254l256.774 256.775c6.249 6.248 14.438 9.372 22.627 9.372s16.379-3.124 22.627-9.372c12.497-12.497 12.497-32.759 0-45.255l-203.3-203.301h628.36c17.036 0 30.846-13.81 30.846-30.846s-13.81-30.846-30.846-30.846z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Swiper;