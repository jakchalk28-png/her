"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Eye, Smile, Heart, Stars } from "lucide-react";
import confetti from "canvas-confetti";

export default function ScrollJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [success, setSuccess] = useState(false);
  const [enlargedImage, setEnlargedImage] = useState<string | null>(null);

  const handleNoHover = () => {
    const randomX = (Math.random() - 0.5) * 300;
    const randomY = (Math.random() - 0.5) * 300;
    setNoPosition({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    setSuccess(true);

    // Confetti shower
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#ffc6d9", "#c4b5fd", "#ffffff"],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#ffc6d9", "#c4b5fd", "#ffffff"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-[#0a0510] via-[#1a0b26] to-[#0a0510]"
          style={{
            opacity: useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 1]),
          }}
        />
        {/* Floating particles background (simplified with CSS animation below) */}
        <div className="particles-container absolute inset-0 overflow-hidden opacity-30">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              initial={{
                x:
                  Math.random() *
                  (typeof window !== "undefined" ? window.innerWidth : 1000),
                y:
                  Math.random() *
                  (typeof window !== "undefined" ? window.innerHeight : 1000),
                scale: Math.random() * 2,
              }}
              animate={{
                y: [null, Math.random() * -500],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 10 + Math.random() * 20,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 w-full flex flex-col">
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute top-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-pink-200/50 animate-bounce"
        >
          <span className="text-sm tracking-widest uppercase mb-2 font-mono">scroll down</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-pink-200/50 to-transparent" />
        </motion.div>

        {/* Section 6: Space Scene */}
        <div className="min-h-screen flex flex-col items-center justify-center py-32 space-y-32 mt-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1 }}
            className="text-3xl md:text-5xl font-heading text-pink-100 glow-text text-center px-4"
          >
            out of billions of people...
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1 }}
            className="text-3xl md:text-5xl font-heading text-purple-200 glow-text text-center px-4"
          >
            my heart really said...
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-6xl font-heading text-pink-300 glow-text text-center px-4"
          >
            yeah. her again.
          </motion.div>
        </div>

        {/* Section 7: What I Fell For */}
        <div className="min-h-screen py-32 px-6 max-w-4xl mx-auto w-full flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading text-white mb-24 tracking-wider text-center"
          >
            What I Fell For
          </motion.h2>

          <div className="space-y-32 w-full">
            <div className="text-center space-y-16">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-2xl text-pink-100"
              >
                I didn&apos;t just fall for a person.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-2xl text-purple-100"
              >
                I fell for little things.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mt-32">
              {[
                {
                  icon: (
                    <img
                      src="/eyes.png"
                      alt="these eyes"
                      className="w-40 h-16 object-cover rounded-xl shadow-lg shadow-pink-500/20"
                    />
                  ),
                  imgSrc: "/eyes.png",
                  title: "these eyes",
                  desc: "the eyes i could stare into for hours",
                  delay: 0.2,
                },
                {
                  icon: (
                    <img
                      src="/smile.png"
                      alt="this smile"
                      className="w-40 h-16 object-cover rounded-xl shadow-lg shadow-pink-500/20"
                    />
                  ),
                  imgSrc: "/smile.png",
                  title: "this smile",
                  desc: "the one that always wins against my mood",
                  delay: 0.4,
                },
                {
                  icon: <Heart size={48} strokeWidth={1} />,
                  imgSrc: null,
                  title: "and this",
                  desc: "whatever this thing is that makes me keep choosing you",
                  delay: 0.6,
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.8, delay: item.delay }}
                  className="flex flex-col items-center text-center space-y-6"
                >
                  <div className="h-32 flex items-center justify-center w-full">
                    <motion.div
                      whileHover={item.imgSrc ? { scale: 1.05, rotate: 2 } : { scale: 1.1, rotate: 5 }}
                      onClick={() => item.imgSrc && setEnlargedImage(item.imgSrc)}
                      className={`p-6 rounded-full bg-white/5 border border-pink-300/20 text-pink-200 ${item.imgSrc ? 'cursor-pointer hover:bg-white/10 transition-colors' : ''}`}
                    >
                      {item.icon}
                    </motion.div>
                  </div>
                  <div>
                    <h3 className="text-3xl font-heading text-pink-100 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-pink-200/60 font-sans leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 8: Small Letter */}
        <div className="min-h-screen flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="glass-card p-8 md:p-12 rounded-3xl max-w-2xl w-full text-center relative shadow-[0_0_40px_rgba(255,198,217,0.1)]"
          >
            <Stars
              className="absolute top-6 right-6 text-pink-300/30"
              size={24}
            />
            <Stars
              className="absolute bottom-6 left-6 text-purple-300/30"
              size={20}
            />
            <p className="text-xl md:text-2xl font-heading text-pink-50 leading-loose tracking-wide">
              "things got messy for a bit. but even after everything, somehow i
              still keep choosing you. and maybe that's worth listening to."
            </p>
          </motion.div>
        </div>

        {/* Final Section */}
        <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
          {!success ? (
            <div className="flex flex-col items-center w-full">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-6xl md:text-8xl font-heading text-white mb-20 glow-text"
              >
                so...
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 2, duration: 1 }}
                className="flex flex-col items-center space-y-12"
              >
                <h1 className="text-3xl md:text-5xl font-heading text-pink-200 text-center leading-tight">
                  can i be your boyfriend again? 💗
                </h1>

                <div className="flex items-center gap-8 relative mt-8">
                  <motion.button
                    onClick={handleYesClick}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 text-white font-bold text-xl shadow-[0_0_30px_rgba(255,198,217,0.5)] hover:shadow-[0_0_50px_rgba(255,198,217,0.8)] transition-all z-20"
                  >
                    YESSSS
                  </motion.button>

                  <motion.button
                    animate={{ x: noPosition.x, y: noPosition.y }}
                    onMouseEnter={handleNoHover}
                    onClick={handleNoHover}
                    className="px-8 py-4 rounded-full bg-white/10 text-white/50 hover:bg-white/20 transition-colors z-10 absolute left-[120%]"
                  >
                    no
                  </motion.button>
                </div>
              </motion.div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: "spring" }}
              className="flex flex-col items-center text-center space-y-8 z-20 bg-black/40 p-12 rounded-3xl backdrop-blur-md border border-pink-500/30"
            >
              <div className="absolute inset-0 bg-pink-500/20 blur-[100px] rounded-full" />
              <Heart className="w-24 h-24 text-pink-400 fill-pink-400 animate-pulse" />
              <h2 className="text-4xl md:text-6xl font-heading text-white glow-text tracking-widest uppercase">
                MISSION SUCCESS
              </h2>
              <p className="text-2xl md:text-4xl font-heading text-pink-200">
                we're dumb together again ✨
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Image Enlargement Modal */}
      <AnimatePresence>
        {enlargedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setEnlargedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-[90vh] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(255,198,217,0.3)]"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={enlargedImage} 
                alt="Enlarged view" 
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setEnlargedImage(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white/80 hover:text-white hover:bg-black/80 backdrop-blur-md transition-all"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
