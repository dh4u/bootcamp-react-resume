import {useEffect} from 'react';

import {SectionId} from '../data/data';

export const useNavObserver = (selectors: string, handler: (section: SectionId | null) => void) => {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll(selectors)).reverse();
    const update = () => {
      // Contact may be too short to reach the top of the viewport.
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const active = atBottom
        ? sections[0]
        : sections.find(section => section.getBoundingClientRect().top <= Math.min(180, window.innerHeight * 0.5));
      handler(active ? (active.id as SectionId) : null);
    };

    update();
    window.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update);
    const observer = new ResizeObserver(update);
    sections.forEach(section => observer.observe(section));
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [selectors, handler]);
};
