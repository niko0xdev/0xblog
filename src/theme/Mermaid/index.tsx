import React, {useEffect, useRef, useState} from 'react';
import Original from '@theme-original/Mermaid';
import type {Props} from '@theme/Mermaid';

export default function Mermaid(props: Props) {
  const container = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      setNearViewport(true);
    }, {rootMargin: '500px 0px'});
    if (container.current) observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className="nk-mermaid">
      {nearViewport && <Original {...props} />}
      <noscript><pre><code>{props.value}</code></pre></noscript>
    </div>
  );
}
