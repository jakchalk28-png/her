"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";

export default function CompatibilityScanner({ onNext }: { onNext: () => void }) {
  const [scanComplete, setScanComplete] = useState(false);

  const stats = [
    { label: "Humor compatibility", value: 100 },
    { label: "Chaos compatibility", value: 100 },
    { label: "Stubbornness", value: 100 },
    { label: "Still caring", value: 1000 },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setScanComplete(true);
    }, 4500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div 
      className="h-screen w-full flex flex-col items-center justify-center p-6 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50, transition: { duration: 0.8 } }}
    >
      <div className="w-full max-w-md space-y-8">
        <div className="flex items-center justify-center gap-3 mb-8 text-pink-300">
          <Activity size={24} className={!scanComplete ? "animate-pulse" : ""} />
          <h2 className="text-xl font-mono uppercase tracking-widest text-center">
            {scanComplete ? "Scan Complete" : "Running Diagnostics..."}
          </h2>
        </div>

        <div className="space-y-6 bg-black/40 p-8 rounded-2xl border border-white/5 font-mono">
          {stats.map((stat, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between text-sm text-pink-200/70">
                <span>{stat.label}</span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 + i * 0.8 }}
                >
                  {stat.value}%
                </motion.span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-pink-500 to-purple-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: stat.value > 100 ? "100%" : `${stat.value}%` }}
                  transition={{ duration: 1.5, delay: 0.5 + i * 0.8, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="h-24 flex flex-col items-center justify-end">
          {scanComplete && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-6"
            >
              <p className="text-xl font-heading text-pink-100 glow-text">
                results are concerning...
              </p>
              <motion.button
                onClick={onNext}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-pink-300/30 text-pink-100 backdrop-blur-md transition-all shadow-[0_0_15px_rgba(255,198,217,0.2)]"
              >
                continue
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
