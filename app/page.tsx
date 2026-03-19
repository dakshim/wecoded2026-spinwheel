'use client';

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { Users, TrendingUp, History, Play, Info, X, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { useDrag } from '@use-gesture/react';
import AvatarBackground from './components/AvatarBackground';


type Mode = 'allyship' | 'growth' | 'legacy';
const MODE_ORDER: Mode[] = ['legacy', 'allyship', 'growth'];

interface Slice {
  label: string;
  title: string;
  detail: string;
  image?: string;
  link?: string;
}

const MODES: Record<Mode, {
  title: string;
  shortLabel: string;
  colors: string[];
  slices: Slice[];
  icon: React.ElementType;
}> = {
  legacy: {
    title: "The Legacy Wheel",
    shortLabel: "Observe",
    colors: ['#9333ea', '#7e22ce', '#6b21a8', '#581c87', '#a855f7', '#c084fc'],
    icon: History,
    slices: [
      {
        label: "Ada Lovelace",
        title: "The First Visionary",
        detail: "In 1843, she wrote the first algorithm for a machine. She saw that computers could do more than math—they could create.",
        image: "/ada-lovelace.jpg",
        link: "https://en.wikipedia.org/wiki/Ada_Lovelace"
      },
      {
        label: "Grace Hopper",
        title: "The Queen of Code",
        detail: "A Navy Rear Admiral who invented the first compiler. She famously said, \"It's easier to ask forgiveness than permission.\"",
        image: "/grace-m-hopper.jpg",
        link: "https://en.wikipedia.org/wiki/Grace_Hopper"
      },
      {
        label: "Katherine Johnson",
        title: "The Human Computer",
        detail: "Her orbital calculations for NASA were critical to the first U.S. spaceflights. She broke racial and gender lines in STEM.",
        image: "/katherine-johnson.jpg",
        link: "https://en.wikipedia.org/wiki/Katherine_Johnson"
      },
      {
        label: "Hedy Lamarr",
        title: "The Frequency Hopper",
        detail: "Beyond her film fame, she co-invented the technology that paved the way for modern Wi-Fi, Bluetooth, and GPS.",
        image: "/hedy-lamarr.jpg",
        link: "https://en.wikipedia.org/wiki/Hedy_Lamarr"
      },
      {
        label: "Reshma Saujani",
        title: "The Pipeline Builder",
        detail: "Founder of Girls Who Code. She shifted the narrative from \"perfection\" to \"bravery\" for thousands of young developers.",
        image: "/reshma-saujani.jpg",
        link: "https://en.wikipedia.org/wiki/Reshma_Saujani"
      },
      {
        label: "Radia Perlman",
        title: "Mother of Internet",
        detail: "She invented the Spanning Tree Protocol (STP), fundamental to how network bridges work and the internet functions today.",
        image: "/radia-perlman.jpg",
        link: "https://en.wikipedia.org/wiki/Radia_Perlman"
      },
      {
        label: "Margaret Hamilton",
        title: "Apollo Code Lead",
        detail: "She led the team that developed the onboard flight software for the Apollo space program, coining the term \"Software Engineering.\"",
        image: "/margaret-hamilton.jpg",
        link: "https://en.wikipedia.org/wiki/Margaret_Hamilton_(software_engineer)"
      },
      {
        label: "Fei-Fei Li",
        title: "The AI Ethicist",
        detail: "A pioneer in computer vision (ImageNet) who advocates for \"Human-Centered AI\" to ensure technology serves everyone fairly.",
        image: "/fei-fei-li.jpg",
        link: "https://en.wikipedia.org/wiki/Fei-Fei_Li"
      },
      {
        label: "Megan Smith",
        title: "Tech Policy Pioneer",
        detail: "As the first female U.S. CTO, she worked to dismantle \"hidden figures\" history and pushed for net neutrality and diversity.",
        image: "/megan-smith.jpg",
        link: "https://en.wikipedia.org/wiki/Megan_Smith"
      },
      {
        label: "Dr. Bhavani Rao",
        title: "Equity in AI",
        detail: "(2026 Leader) A key voice at the AI Impact Summit, ensuring AI development includes rural and underrepresented communities.",
        image: "/bhavani-rao.jpg",
        link: "https://en.wikipedia.org/wiki/Bhavani_Rao"
      },
    ]
  },
  allyship: {
    title: "The Allyship Wheel",
    shortLabel: "Ally",
    colors: ['#0d9488', '#0f766e', '#115e59', '#134e4a', '#14b8a6', '#2dd4bf'],
    icon: Users,
    slices: [
      { label: "Amplify a Voice", title: "Pass the Mic", detail: "If you notice a colleague's idea being ignored or interrupted, redirect the conversation back to them." },
      { label: "Audit for Bias", title: "Check the Lens", detail: "Look at your documentation, code comments, or hiring rubrics. Is there coded bias hiding in plain sight?" },
      { label: "Sponsor a Peer", title: "Open the Door", detail: "Mentoring is advice; sponsoring is action. Recommend a marginalized peer for a high-visibility project." },
      { label: "Mentor with Intent", title: "Knowledge Equity", detail: "Share your \"hidden\" industry knowledge. Demystifying the path to promotion is a powerful act of allyship." },
      { label: "Interrupt the Bias", title: "Speak Up Early", detail: "If you hear a microaggression or a biased comment, address it calmly and clearly in the moment." },
      { label: "Diversify Your Feed", title: "Broaden the Input", detail: "Follow and learn from developers whose backgrounds differ from yours. Who we listen to shapes how we build." },
      { label: "Listen First", title: "Impact > Intent", detail: "When someone shares an experience of exclusion, listen without being defensive. Their reality is valid." },
      { label: "Advocate for Pay", title: "Equity in Value", detail: "Support transparent pay structures and advocate for equal compensation for equal impact across your team." },
      { label: "Inclusive Design", title: "Build for All", detail: "Challenge your team to consider accessibility and diverse user personas at the start of every feature." },
      { label: "Be a Buffer", title: "Shoulder the Load", detail: "Take on the \"office housework\" or administrative tasks that often disproportionately fall to marginalized peers." },
    ]
  },
  growth: {
    title: "The Growth Wheel",
    shortLabel: "Grow",
    colors: ['#d97706', '#b45309', '#92400e', '#78350f', '#f59e0b', '#fbbf24'],
    icon: TrendingUp,
    slices: [
      { label: "Code != Worth", title: "You Are Not Your Code", detail: "A bug is a technical hurdle, not a personal failure. Your value as a developer stays high even when the build is red." },
      { label: "I Belong Here", title: "Take Up Space", detail: "The tech industry is better, smarter, and more creative because your unique perspective is in the room." },
      { label: "Solving > Knowing", title: "Master Problem-Solver", detail: "Engineering isn't about memorizing syntax; it's about the logic and heart you bring to solving the \"impossible.\"" },
      { label: "Valuable Today", title: "Present-Tense Power", detail: "You don't need to be a \"Senior\" to be an asset. Your contributions right now are helping the team move forward." },
      { label: "Unique Feature", title: "Diversity is a Feature", detail: "Your background isn't a \"gap\" to fill—it's a specialized tool that helps you see solutions others might miss." },
      { label: "Proven Success", title: "Look at Your Track Record", detail: "Remember every \"unsolvable\" problem you've already conquered. This current challenge is just next on your list." },
      { label: "Mature Mentality", title: "The Strength to Ask", detail: "Reaching out for help isn't a sign of weakness; it’s the hallmark of a senior-level, collaborative mindset." },
      { label: "Future Creator", title: "Architect of Tomorrow", detail: "You aren't just using tools; you are building the infrastructure of the future. Own that influence!" },
      { label: "Vital Voice", title: "Unmute Your Impact", detail: "When you speak up, you spark better design, better ethics, and better code. Your voice is a technical requirement." },
      { label: "Data, Not Failure", title: "Iteration over Perfection", detail: "A failed test isn't a stop sign; it's just a data point showing you exactly where the path to the solution lies." },
    ]
  }
};


export default function SpinWheelPage() {
  const [mode, setMode] = useState<Mode>('legacy');
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<Slice | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [clink, setClink] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentRotation = useRef(0);
  const lastSliceIndex = useRef(-1);

  // Gesture handling
  const bind = useDrag(({ swipe: [sx] }: any) => {
    if (isSpinning) return;
    
    const currentIndex = MODE_ORDER.indexOf(mode);
    if (sx === 1) { // Swipe Right -> Next
      const nextIndex = (currentIndex + 1) % MODE_ORDER.length;
      setMode(MODE_ORDER[nextIndex]);
      setResult(null);
    } else if (sx === -1) { // Swipe Left -> Prev
      const prevIndex = (currentIndex - 1 + MODE_ORDER.length) % MODE_ORDER.length;
      setMode(MODE_ORDER[prevIndex]);
      setResult(null);
    }
  }, {
    swipe: {
      distance: 30,
      velocity: 0.1
    }
  });

  // Crypto random helper
  const getCryptoRandom = () => {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return array[0] / (0xffffffff + 1);
  };

  const drawWheel = useCallback((rotation: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const currentModeData = MODES[mode];
    const slices = currentModeData.slices;
    const sliceAngle = (2 * Math.PI) / slices.length;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = canvas.width / 2 - 10;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate((rotation * Math.PI) / 180);

    slices.forEach((slice, i) => {
      const angle = i * sliceAngle;

      // Draw slice
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, angle, angle + sliceAngle);
      ctx.fillStyle = currentModeData.colors[i % currentModeData.colors.length];
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw text
      ctx.save();
      ctx.rotate(angle + sliceAngle / 2);
      ctx.fillStyle = 'white';
      ctx.font = 'bold 24px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(slice.label.toUpperCase(), radius - 40, 8);
      ctx.restore();
    });

    ctx.restore();

    // Inner Hub Shadow
    ctx.beginPath();
    ctx.arc(centerX, centerY, 60, 0, 2 * Math.PI);
    ctx.fillStyle = '#0a0a0a';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 4;
    ctx.stroke();
  }, [mode]);

  useEffect(() => {
    drawWheel(currentRotation.current);
  }, [drawWheel]);

  const spin = useCallback(() => {
    if (isSpinning) return;

    setIsSpinning(true);
    setResult(null);

    const extraSpins = 5 + getCryptoRandom() * 5;
    const randomStop = getCryptoRandom() * 360;
    const totalRotation = extraSpins * 360 + randomStop;

    const startRotation = currentRotation.current;
    const targetRotation = startRotation + totalRotation;

    const duration = 4000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
      const currentPos = startRotation + (targetRotation - startRotation) * easeOut(progress);

      drawWheel(currentPos);
      currentRotation.current = currentPos;

      // Clink detection (Pointer is at top, which is -90 degrees in canvas space)
      const sliceSize = 360 / MODES[mode].slices.length;
      const normalizedRotation = (currentPos % 360 + 360) % 360;
      // The pointer is at 270 degrees (top) in canvas coordinate system (0 is right)
      const currentSliceIndex = Math.floor(((360 - normalizedRotation + 270) % 360) / sliceSize);

      if (currentSliceIndex !== lastSliceIndex.current) {
        setClink(true);
        setTimeout(() => setClink(false), 50);
        lastSliceIndex.current = currentSliceIndex;
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsSpinning(false);
        // Precise calculation for landing
        const finalNormalized = (targetRotation % 360 + 360) % 360;
        const finalSliceIndex = Math.floor(((360 - finalNormalized + 270) % 360) / sliceSize);
        const landedSlice = MODES[mode].slices[finalSliceIndex % MODES[mode].slices.length];
        setResult(landedSlice);
        setShowModal(true);
      }
    };

    requestAnimationFrame(animate);
  }, [isSpinning, mode, drawWheel]);

  const changeMode = (newMode: Mode) => {
    if (isSpinning) return;
    setMode(newMode);
    setResult(null);
  };

  const currentModeData = MODES[mode];

  return (
    <main 
      {...bind()}
      className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-6 md:p-4 font-sans overflow-x-hidden relative touch-action-none"
      style={{ touchAction: 'none' }}
    >
      {/* Scrolling Background */}
      <AvatarBackground />


      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] opacity-20 transition-colors duration-1000"
          style={{ backgroundColor: currentModeData.colors[0] }}
        />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6 z-10"
      >
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-2 italic">
          WeCoded <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">2026</span>
        </h1>
        <p className="text-sm md:text-base font-mono tracking-widest opacity-60 uppercase">
          Celebrating Gender Equity in Tech
        </p>
      </motion.div>

      {/* Menu Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex gap-2 p-1 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 mb-8 z-20"
      >
        {(Object.keys(MODES) as Mode[]).map((m) => {
          const M = MODES[m];
          const Icon = M.icon;
          const isActive = mode === m;
          return (
            <button
              key={m}
              onClick={() => changeMode(m)}
              disabled={isSpinning}
              aria-label={`Switch to ${M.title}`}
              className={`relative flex items-center cursor-pointer gap-2 px-6 py-3 rounded-xl transition-colors duration-300 ${isActive
                ? 'text-black'
                : 'text-white/60 hover:text-white'
                } ${isSpinning ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-white rounded-xl shadow-lg"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Icon size={18} />
                <span className="font-bold uppercase tracking-widest text-xs">{M.shortLabel}</span>
              </span>
            </button>
          );
        })}
      </motion.div>

      {/* Wheel Container */}
      <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center z-10">

        {/* Pointer */}
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-30 transition-transform ${clink ? 'pointer-clink' : ''}`}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 40L37.3205 10H2.67949L20 40Z" fill="white" />
            <path d="M20 30L30 12H10L20 30Z" fill={currentModeData.colors[0]} />
          </svg>
        </div>

        {/* The Wheel (Canvas) */}
        <div className="relative w-full h-full rounded-full border-8 border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.1)] overflow-hidden bg-[#0a0a0a]">
          <canvas
            ref={canvasRef}
            width={1000}
            height={1000}
            className="w-full h-full"
            role="img"
            aria-label="Spinning wheel with various tech icons and names"
            style={{ willChange: 'transform' }}
          />
          {/* Inner Shadow Overlay */}
          <div className="absolute inset-0 rounded-full shadow-[inset_0_0_100px_rgba(0,0,0,0.5)] pointer-events-none" />
        </div>

        {/* Central Spin Button (Desktop Only) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 hidden md:block">
          <button
            onClick={spin}
            disabled={isSpinning}
            aria-label={isSpinning ? "Wheel is spinning" : "Spin the wheel"}
            className={`w-24 h-24 md:w-28 md:h-28 rounded-full cursor-pointer flex flex-col items-center  justify-center transition-all duration-300 group ${isSpinning ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 active:scale-95'}`}
            style={{ backgroundColor: currentModeData.colors[0] }}
          >
            <Play className={`mb-1 ${isSpinning ? 'animate-pulse' : ''}`} fill="white" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Spin</span>
          </button>
        </div>
      </div>

      {/* Mobile Spin Button */}
      <div className="mt-8 md:hidden z-20 w-full px-4 ">
        <button
          onClick={spin}
          disabled={isSpinning}
          aria-label={isSpinning ? "Wheel is spinning" : "Spin the wheel"}
          className={`w-full py-5 rounded-2xl flex items-center  mx-auto justify-center max-w-md gap-3 cursor-pointer font-black uppercase tracking-[0.2em] transition-all ${isSpinning ? 'opacity-50 cursor-not-allowed' : 'active:scale-[0.98]'}`}
          style={{ backgroundColor: currentModeData.colors[0] }}
        >
          <Play className={isSpinning ? 'animate-pulse' : ''} fill="white" />
          {isSpinning ? 'Spinning...' : 'Spin the Wheel'}
        </button>
      </div>

      {/* Mode Title Display */}
      <div className="mt-8 text-center z-10">
        <motion.h2
          key={mode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold uppercase tracking-widest mb-1 italic"
          aria-live="polite"
        >
          {currentModeData.title}
        </motion.h2>
      </div>

      {/* Result Modal */}
      <AnimatePresence>
        {showModal && result && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#111] border border-white/10 p-8 rounded-3xl max-w-md w-full relative overflow-hidden"
            >
              <div
                className="absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[60px] opacity-30"
                style={{ backgroundColor: currentModeData.colors[0] }}
              />

              <button
                onClick={() => setShowModal(false)}
                aria-label="Close result modal"
                className="absolute  cursor-pointer top-4 right-4 p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-2xl" style={{ backgroundColor: currentModeData.colors[0] }}>
                  <Info size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest opacity-50 font-mono">Deep Dive Result</p>
                  <h3 className="text-xl font-black uppercase tracking-tight leading-tight">{result.label}</h3>
                  <p className="text-xs font-bold text-white/70 uppercase tracking-widest mt-1">{result.title}</p>
                </div>
              </div>

              {result.image && (
                <div className="relative w-full h-108 mb-6 rounded-2xl overflow-hidden border border-white/10">
                  <Image
                    src={result.image}
                    alt={result.title}
                    fill
                    className="object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              <p className="text-gray-400 leading-relaxed mb-8">
                {result.detail}
              </p>

              <div className="flex flex-col gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="w-full py-4 rounded-2xl cursor-pointer font-bold uppercase tracking-widest transition-all hover:brightness-110 active:scale-[0.98]"
                  style={{ backgroundColor: currentModeData.colors[0] }}
                >
                  Got it
                </button>

                {result.link && (
                  <a
                    href={result.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-2 text-xs font-mono opacity-50 hover:opacity-100 transition-opacity uppercase tracking-widest"
                  >
                    <ExternalLink size={12} />
                    Learn More
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer Info */}
      <div className="mt-auto pt-8 text-[10px] font-mono opacity-30 uppercase tracking-[0.2em] z-10">
        Built for the 2026 WeCoded Challenge &bull; Frontend Art Prompt
      </div>
    </main>
  );
}
