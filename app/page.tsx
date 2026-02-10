"use client";

import { useState, useRef, UIEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HeartRain from "../components/HeartRain";
import GlassCard from "../components/GlassCard";
import LoveButton from "../components/LoveButton";
import SwipeHint from "../components/SwipeHint";

export default function Page() {
  const [started, setStarted] = useState(false);
  const [palette, setPalette] = useState(0);
  const [boost, setBoost] = useState(0);
  const [shake, setShake] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const BACKGROUNDS = [
    "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
    "linear-gradient(135deg, #ff2d55 0%, #ffb3c7 100%)",
    "linear-gradient(135deg, #0a2a66 0%, #1f7aff 100%)",
    "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  ];

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    const sectionHeight = window.innerHeight;
    const scroll = e.currentTarget.scrollTop;
    const index = Math.round(scroll / sectionHeight);
    setPalette(index);
  };

  const startExperience = () => {
    setStarted(true);
    setPalette(1);
    
    const audio = new Audio("/_a1keys/background.mp3");
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;
    audio.play().catch(() => {
      window.addEventListener("click", () => audio.play(), { once: true });
    });
  };

  const triggerBurst = () => {
    setBoost(5);
    setShake(prev => prev + 1);
    setTimeout(() => setBoost(0), 800);
  };

  return (
    <main className="h-screen w-full relative overflow-hidden text-white">
      <div 
        className="absolute inset-0 z-[-1] bg-transition"
        style={{ background: BACKGROUNDS[palette % BACKGROUNDS.length] }}
      />
      
      <HeartRain palette={palette} boost={boost} enabled={started} />

      <AnimatePresence>
        {!started && (
          <motion.div 
            exit={{ opacity: 0, scale: 1.5 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black"
          >
            <motion.button
              onClick={startExperience}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-32 h-32 rounded-full bg-gradient-to-br from-pink-500 to-red-600 shadow-[0_0_50px_rgba(255,45,85,0.6)] flex items-center justify-center text-5xl"
            >
              ❤️
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {started && (
        <div 
          className="h-full w-full overflow-y-auto snap-y snap-mandatory scroll-smooth"
          onScroll={handleScroll}
        >
          <section className="h-screen w-full snap-start flex items-center justify-center relative">
            <GlassCard shakeToken={shake}>
              <div className="text-center">
                <h1 className="text-4xl font-bold mb-2 text-glow">Happy Valentine&apos;s</h1>
                <p className="text-lg opacity-90">To the sweetest couple</p>
                <div className="mt-8 opacity-80">Scroll down</div>
              </div>
            </GlassCard>
            <SwipeHint text="Swipe Up" />
          </section>

          <section className="h-screen w-full snap-start flex items-center justify-center relative">
            <GlassCard shakeToken={shake}>
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl">
                  <img src="/_a2keys/male.png" alt="Mr Kitty" className="w-full h-full object-cover" />
                </div>
                <h2 className="text-2xl font-bold">Mr. Kitty</h2>
                <p className="italic">
                  &quot;You make my world brighter just by being in it. Every moment with you is my favorite memory.&quot;
                </p>
                <LoveButton onClick={triggerBurst} />
              </div>
            </GlassCard>
          </section>

          <section className="h-screen w-full snap-start flex items-center justify-center relative">
            <GlassCard shakeToken={shake}>
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl">
                  <img src="/_a2keys/female.png" alt="Ms Kitty" className="w-full h-full object-cover" />
                </div>
                <h2 className="text-2xl font-bold">Ms. Kitty</h2>
                <p className="italic">
                  &quot;You are my safe place, my biggest smile, and my best adventure. I love you more than words can say.&quot;
                </p>
                <LoveButton onClick={triggerBurst} />
              </div>
            </GlassCard>
          </section>

          <section className="h-screen w-full snap-start flex items-center justify-center relative">
            <GlassCard shakeToken={shake}>
              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <motion.img 
                    src="/_a2keys/male.png" 
                    alt="Male Icon"
                    className="w-20 h-20 rounded-full border-2 border-white"
                    initial={{ x: -50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1 }}
                  />
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring" }}
                    className="text-3xl"
                  >
                    ❤️
                  </motion.div>
                  <motion.img 
                    src="/_a2keys/female.png" 
                    alt="Female Icon"
                    className="w-20 h-20 rounded-full border-2 border-white"
                    initial={{ x: 50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1 }}
                  />
                </div>
                <h2 className="text-3xl font-bold mb-4">Together Forever</h2>
                <p className="opacity-90 max-w-xs mx-auto">
                  Like Mr. and Ms. Kitty, may we always find our way back to each other.
                </p>
                <div className="mt-6">
                  <img src="/_a2keys/tgt.png" alt="Together" className="w-32 mx-auto drop-shadow-xl floating" />
                </div>
              </div>
            </GlassCard>
          </section>
        </div>
      )}
    </main>
  );
}