'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const GrayReelSection: React.FC = () => {
  const outerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const iframe = iframeRef.current;
    if (!outer || !iframe) return;

    // Use pure CSS sticky for pinning so ScrollTrigger never modifies or reparents React DOM nodes
    const trigger = ScrollTrigger.create({
      trigger: outer,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        try {
          iframe.contentWindow?.postMessage(
            {
              type: 'SEEK',
              progress: self.progress,
            },
            '*'
          );
        } catch {
          // ignore
        }
      },
    });

    // Forward wheel events from iframe so scrolling feels native
    const handleMessage = (e: MessageEvent) => {
      if (e.data && e.data.type === 'IFRAME_WHEEL') {
        window.scrollBy({ top: e.data.deltaY, behavior: 'auto' });
      }
    };
    window.addEventListener('message', handleMessage);

    return () => {
      trigger.kill();
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  return (
    <div
      ref={outerRef}
      className="gray-experience-outer relative w-full"
      style={{
        height: '650vh',
        backgroundColor: '#e7e7e5',
        position: 'relative',
      }}
    >
      <div
        ref={stickyRef}
        className="gray-experience-sticky sticky top-0 left-0 w-full h-screen overflow-hidden"
        style={{
          position: 'sticky',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          backgroundColor: '#e7e7e5',
          overflow: 'hidden',
          zIndex: 20,
        }}
      >
        <iframe
          ref={iframeRef}
          src="/gray-reel/index.html"
          title="Who are we"
          className="w-full h-full border-0 block"
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
            backgroundColor: '#e7e7e5',
            overflow: 'hidden',
            display: 'block',
          }}
        />
      </div>
    </div>
  );
};
