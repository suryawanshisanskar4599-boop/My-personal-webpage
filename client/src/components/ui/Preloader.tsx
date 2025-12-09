import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Play startup sound
    const audio = new Audio("https://cdn.pixabay.com/audio/2022/03/15/audio_765c3b1029.mp3");
    audio.volume = 0.5;
    audio.play().catch((e) => console.log("Audio autoplay blocked by browser policy:", e));

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 10;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(onComplete, 800); // Wait a bit before unmounting
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="w-64 relative">
        {/* Percentage Text */}
        <div className="flex justify-between items-end mb-2 text-primary font-mono">
          <span className="text-4xl font-bold">{Math.round(progress)}%</span>
          <span className="text-sm text-muted-foreground animate-pulse">System Initializing...</span>
        </div>

        {/* Progress Bar Container */}
        <div className="h-1 w-full bg-secondary/30 rounded-full overflow-hidden">
          {/* Animated Progress Bar */}
          <motion.div
            className="h-full bg-gradient-to-r from-primary via-blue-400 to-accent"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
        
        {/* Glow Effect */}
        <div className="absolute top-0 left-0 w-full h-full bg-primary/20 blur-3xl -z-10 opacity-20" />
      </div>
    </motion.div>
  );
}
