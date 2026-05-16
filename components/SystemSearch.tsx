"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Heart } from "lucide-react";

export default function SystemSearch({ onNext }: { onNext: () => void }) {
  const [step, setStep] = useState(0);

  const searches = [
    { query: "favorite person...", result: "you" },
    { query: "person I still think about...", result: "you" },
    { query: "reason for making this website...", result: "also you" },
  ];

  useEffect(() => {
    if (step < searches.length * 2) {
      const timer = setTimeout(() => {
        setStep(s => s + 1);
      }, step % 2 === 0 ? 1500 : 1200); // Wait longer for searching, shorter for result
      return () => clearTimeout(timer);
    }
  }, [step, searches.length]);

  return (
    <motion.div 
      className="h-screen w-full flex flex-col items-center justify-center p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.8 } }}
    >
      <div className="w-full max-w-md space-y-8 relative z-10">
        {searches.map((item, index) => {
          const isSearching = step >= index * 2;
          const isFound = step >= index * 2 + 1;

          if (!isSearching) return null;

          return (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-4 rounded-2xl flex flex-col gap-3"
            >
              <div className="flex items-center gap-3 text-pink-200/70 text-sm">
                <motion.div
                  animate={!isFound ? { rotate: 360 } : {}}
                  transition={{ repeat: !isFound ? Infinity : 0, duration: 2, ease: "linear" }}
                >
                  <Search size={16} />
                </motion.div>
                <span>Searching {item.query}</span>
              </div>
              
              {isFound && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2 text-pink-100 bg-pink-500/20 px-4 py-2 rounded-lg border border-pink-500/30 w-fit"
                >
                  <Heart size={16} className="text-pink-400 fill-pink-400" />
                  <span className="font-medium">Found: {item.result}</span>
                </motion.div>
              )}
            </motion.div>
          );
        })}

        {step >= searches.length * 2 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center pt-8"
          >
            <motion.button
              onClick={onNext}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-500/30 to-purple-500/30 hover:from-pink-500/40 hover:to-purple-500/40 border border-pink-300/30 text-white backdrop-blur-md transition-all shadow-[0_0_15px_rgba(255,198,217,0.2)]"
            >
              continue ✨
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* Background dreamy elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-pink-600/10 rounded-full blur-3xl mix-blend-screen" />
        <div className="absolute bottom-[20%] right-[10%] w-80 h-80 bg-purple-600/10 rounded-full blur-3xl mix-blend-screen" />
      </div>
    </motion.div>
  );
}
