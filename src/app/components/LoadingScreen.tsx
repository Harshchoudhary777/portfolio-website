import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { Code2, Terminal } from "lucide-react";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Initializing");

  const loadingStages = [
    { text: "Initializing System", progress: 0 },
    { text: "Loading Components", progress: 20 },
    { text: "Compiling Assets", progress: 40 },
    { text: "Rendering Interface", progress: 60 },
    { text: "Optimizing Performance", progress: 80 },
    { text: "Ready to Launch", progress: 100 }
  ];

  useEffect(() => {
    let currentStage = 0;
    
    const interval = setInterval(() => {
      if (currentStage < loadingStages.length) {
        setLoadingText(loadingStages[currentStage].text);
        setProgress(loadingStages[currentStage].progress);
        currentStage++;
      } else {
        clearInterval(interval);
        setTimeout(onLoadingComplete, 500);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] bg-slate-950 flex items-center justify-center overflow-hidden"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Animated background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        
        {/* Rotating rings */}
        <motion.div
          className="absolute w-96 h-96 border-2 border-cyan-500/20 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute w-80 h-80 border-2 border-blue-500/20 rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        
        <div className="relative z-10 text-center px-4">
          {/* Logo */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="mb-8 flex justify-center"
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-xl opacity-50"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-full border-2 border-cyan-500/50">
                <Terminal className="w-16 h-16 text-cyan-400" />
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Harsh Choudhary
          </motion.h1>

          {/* Loading text */}
          <motion.div
            className="text-cyan-300 text-lg mb-8 h-8"
            key={loadingText}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {loadingText}...
          </motion.div>

          {/* Progress bar */}
          <div className="max-w-md mx-auto">
            <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden border border-cyan-500/30">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
              {/* Shimmer effect */}
              <motion.div
                className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{ x: ["-100%", "400%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            </div>
            <div className="text-cyan-400 text-sm mt-2">{progress}%</div>
          </div>

          {/* Binary rain effect */}
          <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-cyan-400 font-mono text-xs"
                style={{ left: `${Math.random() * 100}%` }}
                initial={{ y: -20, opacity: 0 }}
                animate={{ 
                  y: "100vh", 
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: "linear"
                }}
              >
                {Math.random() > 0.5 ? "1" : "0"}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
