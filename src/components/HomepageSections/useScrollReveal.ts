import {useEffect, useRef} from 'react';

/**
 * Observes the direct children matching `itemClassName` inside the returned
 * container ref and adds a `revealed` class once each enters the viewport.
 * `once: true` behavior — items never un-reveal on scroll-up.
 */
export default function useScrollReveal<T extends HTMLElement>(itemClassName: string) {
  const containerRef = useRef<T>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof IntersectionObserver === 'undefined') return;

    const items = Array.from(container.getElementsByClassName(itemClassName));
    if (items.length === 0) return;

    const reveal = (entry: IntersectionObserverEntry, obs: IntersectionObserver): void => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('revealed');
      obs.unobserve(entry.target);
    };

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => reveal(entry, observer)),
      {threshold: 0.15},
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [itemClassName]);

  return containerRef;
}
