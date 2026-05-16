"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function LoadingScreen({ onNext }: { onNext: () => void }) {
  const [step, setStep] = useState(0);

  const lines = [
    "initializing...",
    "loading feelings...",
    "loading courage...",
    "loading one specific person...",
    "complete ✓"
  ];

  useEffect(() => {
    if (step < lines.length) {
      const timer = setTimeout(() => setStep(s => s + 1), 1200);
      return () => clearTimeout(timer);
    } else if (step === lines.length) {
      const timer = setTimeout(() => setStep(s => s + 1), 1500);
      return () => clearTimeout(timer);
    }
  }, [step, lines.length]);

  return (
    <motion.div 
      className="h-screen w-full flex flex-col items-center justify-center bg-black p-6 font-mono text-sm sm:text-base md:text-lg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1 } }}
    >
      {step <= lines.length ? (
        <div className="w-full max-w-md text-left text-pink-200">
          {lines.slice(0, step).map((line, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-2"
            >
              &gt; {line}
            </motion.div>
          ))}
          <motion.div 
            animate={{ opacity: [1, 0] }} 
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-2 h-4 bg-pink-300 ml-1 translate-y-1"
          />
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="flex flex-col items-center text-center space-y-8"
        >
          <h1 className="text-3xl md:text-5xl font-heading text-pink-200 glow-text tracking-wide">
            okay um... hi 💗
          </h1>
          <motion.button
            onClick={onNext}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-pink-300/30 text-pink-100 backdrop-blur-md transition-all shadow-[0_0_15px_rgba(255,198,217,0.2)] hover:shadow-[0_0_25px_rgba(255,198,217,0.4)]"
          >
            continue
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
}
