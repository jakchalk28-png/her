"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import SystemSearch from "@/components/SystemSearch";
import ChoosePath from "@/components/ChoosePath";
import CompatibilityScanner from "@/components/CompatibilityScanner";
import ScrollJourney from "@/components/ScrollJourney";

// Optional: Background music component
import MusicToggle from "@/components/MusicToggle";

export default function Home() {
  const [currentSection, setCurrentSection] = useState(0);

  const nextSection = () => {
    setCurrentSection((prev) => prev + 1);
  };

  return (
    <main className="min-h-screen bg-[#0a0510] text-white relative">
      <MusicToggle />
      
      <AnimatePresence mode="wait">
        {currentSection === 0 && <LoadingScreen key="loading" onNext={nextSection} />}
        {currentSection === 1 && <SystemSearch key="search" onNext={nextSection} />}
        {currentSection === 2 && <ChoosePath key="path" onNext={nextSection} />}
        {currentSection === 3 && <CompatibilityScanner key="scanner" onNext={nextSection} />}
        {currentSection === 4 && <ScrollJourney key="journey" />}
      </AnimatePresence>
    </main>
  );
}
