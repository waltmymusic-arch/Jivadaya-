import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { cartAnimationManager, FlyingBookPayload } from '../utils/cartAnimationManager';
import { playCartChimeSound } from '../utils/sound';
import { Book } from '../types';

interface ActiveFlyingBook extends FlyingBookPayload {
  endX: number;
  endY: number;
  midX: number;
  midY: number;
}

interface ParticleBurst {
  id: string;
  x: number;
  y: number;
  particles: {
    id: number;
    angle: number;
    speed: number;
    size: number;
    color: string;
  }[];
}

export const FlyingBookCartOverlay: React.FC = () => {
  const [flyingBooks, setFlyingBooks] = useState<ActiveFlyingBook[]>([]);
  const [bursts, setBursts] = useState<ParticleBurst[]>([]);

  useEffect(() => {
    const unsubscribe = cartAnimationManager.onFly((payload) => {
      // Find destination coordinates of drawer cart circle or header button
      const getTargetCoords = () => {
        let targetEl: HTMLElement | null = null;
        if (payload.target === 'library') {
          targetEl =
            document.getElementById('navbar-library-button') ||
            document.getElementById('navbar-library-container') ||
            document.getElementById('navbar-cart-button');
        } else {
          targetEl =
            document.getElementById('cart-drawer-header-circle') ||
            document.getElementById('navbar-cart-button') ||
            document.getElementById('navbar-cart-container');
        }

        if (targetEl) {
          const rect = targetEl.getBoundingClientRect();
          // If drawer is sliding in, element might be at right or fully in view.
          // When fully in view: rect.left is (window.innerWidth - drawerWidth + padding)
          if (rect.width > 0 && rect.height > 0) {
            // Check if drawer is still off-screen to the right
            if (rect.left < window.innerWidth) {
              return {
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2
              };
            }
          }
        }

        // Precise final resting position of #cart-drawer-header-circle:
        // Drawer is max-w-md (448px) pinned to right: left edge is (window.innerWidth - 448)
        // Header has p-5 sm:p-6 (20px or 24px) padding, circle is 36px wide -> center is ~left edge + 42px
        const isMobile = window.innerWidth < 640;
        const drawerWidth = isMobile ? window.innerWidth : Math.min(448, window.innerWidth);
        const drawerLeft = window.innerWidth - drawerWidth;
        const circleCenterX = drawerLeft + (isMobile ? 38 : 46);
        const circleCenterY = isMobile ? 36 : 42;

        return { x: circleCenterX, y: circleCenterY };
      };

      const coords = getTargetCoords();
      const endX = coords.x;
      const endY = coords.y;

      const safeStartX = Math.max(30, Math.min(window.innerWidth - 30, payload.startX));
      const safeStartY = Math.max(30, Math.min(window.innerHeight - 30, payload.startY));

      // Direct trajectory calculations (no excessive arc that goes off top/sides of screen)
      const deltaX = endX - safeStartX;
      const midX = safeStartX + deltaX * 0.5;
      // Gentle curve staying strictly within the visible viewport (min 40px below the top of viewport)
      const midY = Math.max(40, Math.min(safeStartY, endY) - 30);

      const active: ActiveFlyingBook = {
        ...payload,
        startX: safeStartX,
        startY: safeStartY,
        endX,
        endY,
        midX,
        midY
      };

      setFlyingBooks((prev) => [...prev, active]);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleFlightComplete = (activeItem: ActiveFlyingBook) => {
    // 1. Remove this specific flying book from state immediately
    setFlyingBooks((prev) => prev.filter((b) => b.id !== activeItem.id));

    // 2. Play sparkling audio chime
    playCartChimeSound();

    // 3. Signal target button to bounce & absorb
    if (activeItem.target === 'library') {
      cartAnimationManager.signalLibraryImpact(activeItem.book);
    } else {
      cartAnimationManager.signalImpact(activeItem.book);
    }

    // 4. Create golden / rose sparkle particle burst at destination
    const burstId = `burst-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const colors = activeItem.target === 'library'
      ? ['#E11D48', '#F43F5E', '#FB7185', '#F59E0B', '#FFFFFF', '#E17726']
      : ['#E17726', '#F59E0B', '#FDE68A', '#FFFFFF', '#D97706'];

    const particles = Array.from({ length: 16 }, (_, i) => ({
      id: i,
      angle: (i * (360 / 16)) + (Math.random() * 12 - 6),
      speed: 28 + Math.random() * 38,
      size: 3.5 + Math.random() * 3.5,
      color: colors[i % colors.length]
    }));

    setBursts((prev) => [...prev, { id: burstId, x: activeItem.endX, y: activeItem.endY, particles }]);

    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== burstId));
    }, 600);
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-[999999] overflow-hidden">
      {/* 1. FLYING 3D MINI BOOKS */}
      {flyingBooks.map((item) => (
        <FlyingBookItem
          key={item.id}
          item={item}
          onComplete={() => handleFlightComplete(item)}
        />
      ))}

      {/* 2. SPARKLE BURST UPON ARRIVAL AT CART */}
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="absolute pointer-events-none"
          style={{ left: burst.x, top: burst.y }}
        >
          {/* Central Flash Ring */}
          <motion.div
            initial={{ scale: 0.2, opacity: 1 }}
            animate={{ scale: 2.4, opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full border-2 border-amber-400 bg-amber-400/30"
          />

          {/* Sparkle particles */}
          {burst.particles.map((p) => {
            const rad = (p.angle * Math.PI) / 180;
            const targetX = Math.cos(rad) * p.speed;
            const targetY = Math.sin(rad) * p.speed;

            return (
              <motion.div
                key={p.id}
                initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                animate={{
                  x: targetX,
                  y: targetY,
                  scale: 0,
                  opacity: 0
                }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.8)]"
                style={{
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

// Individual Flying Book Component with Guaranteed Safe Removal
const FlyingBookItem: React.FC<{
  item: ActiveFlyingBook;
  onComplete: () => void;
}> = ({ item, onComplete }) => {
  const completedRef = useRef(false);

  const safeComplete = () => {
    if (!completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  };

  // Hard safety timeout: guarantees removal even under heavy main-thread load
  useEffect(() => {
    const timer = setTimeout(() => {
      safeComplete();
    }, 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{
        x: item.startX,
        y: item.startY,
        scale: 0.7,
        opacity: 0,
        rotate: 0
      }}
      animate={{
        x: [item.startX, item.midX, item.endX],
        y: [item.startY, item.midY, item.endY],
        scale: [0.7, 1.0, 0.05],
        opacity: [0, 1, 0],
        rotate: [0, 90, 240]
      }}
      transition={{
        duration: 0.95,
        ease: [0.25, 0.1, 0.25, 1],
        times: [0, 0.55, 1]
      }}
      onAnimationComplete={safeComplete}
      className="absolute -translate-x-1/2 -translate-y-1/2 will-change-transform pointer-events-none"
    >
      <div className="relative flex items-center justify-center">
        {/* Golden luminous aura */}
        <div className="absolute -inset-2 rounded-lg bg-gradient-to-r from-amber-400 via-[#E17726] to-yellow-300 opacity-80 blur-xs" />

        {/* 3D Mini Book */}
        <div className="relative w-12 h-16 rounded-md bg-[#2E1F14] shadow-2xl border border-amber-300 overflow-hidden flex flex-col justify-between p-0.5">
          {/* Gold spine accent */}
          <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-r from-amber-600 via-yellow-400 to-amber-800" />

          {item.book.coverImage ? (
            <img
              src={item.book.coverImage}
              alt={item.book.title}
              className="w-full h-full object-cover rounded-xs"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-amber-900 to-stone-900 p-0.5 flex flex-col items-center justify-center text-center pl-1.5">
              <span className="text-[6px] font-serif font-bold text-amber-200 uppercase line-clamp-2">
                {item.book.title}
              </span>
            </div>
          )}

          {/* Shimmer glaze */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent pointer-events-none" />
        </div>
      </div>
    </motion.div>
  );
};
