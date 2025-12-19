
import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'image'>('default');
  const audioContextRef = useRef<AudioContext | null>(null);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const mainSpringConfig = { damping: 30, stiffness: 800, mass: 0.5 };
  const trailSpringConfig = { damping: 40, stiffness: 250, mass: 1 };

  const xMain = useSpring(cursorX, mainSpringConfig);
  const yMain = useSpring(cursorY, mainSpringConfig);
  const xTrail = useSpring(cursorX, trailSpringConfig);
  const yTrail = useSpring(cursorY, trailSpringConfig);

  // 初始化 AudioContext
  const getAudioContext = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  };

  // 悬停音效：升级为更炫酷的“数字聚焦”声
  const playHoverSound = (type: 'pointer' | 'image') => {
    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime;
      
      if (type === 'image') {
        // Portfolio 图片悬停声：双频率交叉，模拟扫描聚焦
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.type = 'sine';
        osc2.type = 'triangle';
        
        osc1.frequency.setValueAtTime(800, now);
        osc1.frequency.exponentialRampToValueAtTime(1600, now + 0.1);
        
        osc2.frequency.setValueAtTime(400, now);
        osc2.frequency.exponentialRampToValueAtTime(1200, now + 0.1);

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.04, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.15);
        osc2.stop(now + 0.15);
      } else {
        // 普通交互元素悬停声：简洁的数字滴答
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1200, now);
        gain.gain.setValueAtTime(0.02, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      }
    } catch (e) {}
  };

  // 点击音效：炫酷的数字快门/确认声
  const playClickSound = () => {
    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime;
      
      // 模拟高频点击声
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(1200, now);
      osc1.frequency.exponentialRampToValueAtTime(40, now + 0.1);
      gain1.gain.setValueAtTime(0.1, now);
      gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);

      // 模拟低频冲击感
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(150, now);
      osc2.frequency.exponentialRampToValueAtTime(1, now + 0.2);
      gain2.gain.setValueAtTime(0.15, now);
      gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.1);
      osc2.stop(now + 0.2);
    } catch (e) {}
  };

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    let lastType: string = 'default';

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isPointer = target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('.interactive');
      const isImage = target.tagName === 'IMG' || target.closest('.tilt-card');
      
      let currentType: 'default' | 'pointer' | 'image' = 'default';
      if (isPointer) currentType = 'pointer';
      else if (isImage) currentType = 'image';

      if (currentType !== lastType) {
        if (currentType !== 'default') {
          playHoverSound(currentType as any);
        }
        lastType = currentType;
      }

      setCursorType(currentType);
      setIsHovered(currentType !== 'default');
    };

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'IMG' || target.closest('.tilt-card') || target.closest('img')) {
        playClickSound();
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('click', handleGlobalClick);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('click', handleGlobalClick);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: xMain,
          y: yMain,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
      
      <motion.div
        className="fixed top-0 left-0 border border-white/40 rounded-full pointer-events-none z-[9998] flex items-center justify-center overflow-hidden"
        style={{
          x: xTrail,
          y: yTrail,
          translateX: '-50%',
          translateY: '-50%',
          width: 40,
          height: 40,
        }}
        animate={{
          scale: cursorType === 'pointer' ? 1.8 : cursorType === 'image' ? 2.5 : 1,
          borderColor: isHovered ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.3)',
          backgroundColor: cursorType === 'image' ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {cursorType === 'image' && (
          <motion.span 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 0.4 }}
            className="text-[10px] text-white font-bold tracking-tighter uppercase"
          >
            Scan
          </motion.span>
        )}
      </motion.div>
    </>
  );
};

export default CustomCursor;
