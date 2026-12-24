'use client';

import { useEffect, useRef, useState } from 'react';
import { FiArrowUp, FiChevronUp, FiCompass } from 'react-icons/fi';

import styles from './index.module.scss';

const sections = [
  ['top', '首页'],
  ['location', '坐标'],
  ['story', '我的故事'],
  ['freedom', '自由'],
  ['frames', '摄影'],
  ['open-source', '开源'],
  ['studio', 'ThriveX 展台'],
  ['sponsor', '赞助'],
  ['recent-articles', '最近文章'],
  ['wall', '留言'],
  ['milestone', '里程碑'],
  ['quote', '山顶'],
] as const;

export function BrowseNavigation() {
  const navigationRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const navigation = navigationRef.current;
    const menu = menuRef.current;
    const page = document.getElementById('home-content');
    if (!navigation || !menu || !page) return;

    const targets = sections.map(([id]) => document.getElementById(id));
    let frame = 0;

    function update() {
      frame = 0;
      if (!page || !navigation) return;
      const { top, height } = page.getBoundingClientRect();
      const viewport = window.innerHeight;
      const distance = Math.max(1, height - viewport);
      const progress = Math.min(1, Math.max(0, -top / distance));
      const current = targets.findLastIndex((target) => target && target.getBoundingClientRect().top <= viewport * 0.4);
      setActive(progress >= 0.999 ? sections.length - 1 : Math.max(0, current));
      navigation.style.setProperty('--page-progress', String(progress));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function dismiss(event: PointerEvent) {
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    }

    const resize = new ResizeObserver(schedule);
    resize.observe(page);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('pointerdown', dismiss);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('pointerdown', dismiss);
    };
  }, []);

  return (
    <nav ref={navigationRef} className={styles.navigation} aria-label="浏览本站">
      <div className={styles.progress} aria-hidden="true" />
      <div className={styles.dock}>
        <details
          ref={menuRef}
          className={styles.menu}
          onKeyDown={(event) => {
            if (event.key !== 'Escape' || !event.currentTarget.open) return;
            event.currentTarget.open = false;
            summaryRef.current?.focus();
          }}
        >
          <summary ref={summaryRef} className={styles.summary}>
            <FiCompass aria-hidden="true" />
            <span className="sr-only">浏览目录，当前区块</span>
            <span>{sections[active][1]}</span>
            <FiChevronUp className={styles.chevron} aria-hidden="true" />
          </summary>
          <ul className={styles.links}>
            {sections.map(([id, label], index) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === index ? 'location' : undefined}
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    if (menuRef.current) menuRef.current.open = false;
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </details>
        <a href="#top" className={styles.top} aria-label="返回顶部" title="返回顶部">
          <FiArrowUp aria-hidden="true" />
        </a>
      </div>
    </nav>
  );
}
