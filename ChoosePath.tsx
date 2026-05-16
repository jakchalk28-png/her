"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircleHeart,
  Sparkles,
  Moon,
  Lock,
  Unlock,
  Heart,
} from "lucide-react";

type CardId = "secret" | "important" | "random" | "final";

export default function ChoosePath({ onNext }: { onNext: () => void }) {
  const [openedCards, setOpenedCards] = useState<Set<CardId>>(new Set());
  const [activeCard, setActiveCard] = useState<CardId | null>(null);

  const handleCardClick = (id: CardId) => {
    if (id === "final" && openedCards.size < 3) return;
    if (id === "final" && openedCards.size >= 3) {
      onNext();
      return;
    }

    setActiveCard(id);
    setOpenedCards((prev) => {
      const newSet = new Set(prev);
      newSet.add(id);
      return newSet;
    });
  };

  const cards = [
    {
      id: "secret" as CardId,
      icon: <MessageCircleHeart className="text-pink-300" />,
      title: "Hear a secret",
      content: "i have a HUGE crush on you :)",
    },
    {
      id: "important" as CardId,
      icon: <Sparkles className="text-purple-300" />,
      title: "Open something important",
      content: `okay so hii

first of all i just wanna say this website already proves i’ve lost it because normal people send texts and somehow i sat here making all this for one person

you

and honestly i think that says enough already

but i still wanted to say something

i think life is weird because one minute everything is normal and then suddenly one person walks in and starts becoming part of everything

songs start reminding you of them

random thoughts start becoming about them

you see something funny and before even laughing your brain just goes

"nah i gotta show her this"

and somehow you became that person for me

and even when things got messy for a little bit, i still caught myself doing the same things

still thinking about you

still wanting to talk to you

still choosing you without even trying to

which is honestly kinda unfair because my heart apparently makes decisions without asking me first

rude

but maybe i’m okay with that

because out of everyone in this huge world, with billions of people walking around and doing their own thing

my favorite one somehow ended up being you

so here i am

still being a little dumb

still writing too many feelings

still hoping for us`,
    },
    {
      id: "random" as CardId,
      icon: <Moon className="text-blue-300" />,
      title: "Random thought",
      content: "with you, im really ready to do anything for you i love you",
    },
  ];

  const isFinalUnlocked = openedCards.size >= 3;

  return (
    <motion.div
      className="h-screen w-full flex flex-col items-center justify-center p-6 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.8 } }}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
        <div className="w-[500px] h-[500px] bg-pink-500/5 rounded-full blur-[100px]" />
      </div>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-heading text-pink-200 mb-12 text-center"
      >
        choose a path...
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl relative z-10">
        {cards.map((card, i) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleCardClick(card.id)}
            className={`glass-card p-6 rounded-2xl cursor-pointer flex items-center gap-4 transition-all duration-300 ${
              openedCards.has(card.id)
                ? "bg-white/10 border-pink-300/50"
                : "hover:bg-white/10"
            }`}
          >
            <div className="p-3 rounded-full bg-white/5">{card.icon}</div>
            <span className="text-lg font-medium text-pink-100">
              {card.title}
            </span>
            {openedCards.has(card.id) && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="ml-auto"
              >
                <Heart size={16} className="text-pink-400 fill-pink-400" />
              </motion.div>
            )}
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={
            isFinalUnlocked
              ? {
                  y: -5,
                  scale: 1.02,
                  boxShadow: "0 0 20px rgba(255,198,217,0.4)",
                }
              : {}
          }
          whileTap={isFinalUnlocked ? { scale: 0.98 } : {}}
          onClick={() => handleCardClick("final")}
          className={`glass-card p-6 rounded-2xl flex items-center gap-4 transition-all duration-500 sm:col-span-2 justify-center ${
            isFinalUnlocked
              ? "cursor-pointer bg-gradient-to-r from-pink-500/20 to-purple-500/20 border-pink-400/50 shadow-[0_0_15px_rgba(255,198,217,0.2)]"
              : "opacity-50 cursor-not-allowed grayscale"
          }`}
        >
          <div className="p-3 rounded-full bg-white/5">
            {isFinalUnlocked ? (
              <Unlock className="text-pink-300" />
            ) : (
              <Lock className="text-gray-400" />
            )}
          </div>
          <span
            className={`text-xl font-heading tracking-widest ${isFinalUnlocked ? "text-pink-100 glow-text" : "text-gray-400"}`}
          >
            Final answer
          </span>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeCard && activeCard !== "final" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setActiveCard(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-8 rounded-3xl max-w-md w-full relative overflow-hidden shadow-[0_0_40px_rgba(255,198,217,0.2)] flex flex-col max-h-[85vh]"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-pink-500/20 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center gap-6 h-full overflow-hidden">
                <div className="p-4 rounded-full bg-white/10 text-white shrink-0">
                  {cards.find((c) => c.id === activeCard)?.icon}
                </div>

                <div className="w-full overflow-y-auto pr-4 custom-scrollbar text-center pb-4 flex-1">
                  <p className="text-2xl md:text-3xl font-heading text-pink-50 leading-relaxed whitespace-pre-wrap break-words">
                    {cards.find((c) => c.id === activeCard)?.content}
                  </p>
                </div>

                <button
                  onClick={() => setActiveCard(null)}
                  className="mt-4 px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 text-pink-200 text-sm transition-colors border border-white/10"
                >
                  close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
