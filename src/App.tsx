import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { Loader2, Heart, Music, Volume2, VolumeX, Play } from 'lucide-react';
import { MatrixRain } from './components/MatrixRain';
import { StarryBackground } from './components/StarryBackground';
import { HeartGallery } from './components/HeartGallery';
import { PhotoBook } from './components/PhotoBook';

const NAME = "FARISA SAYANG"; 
// Best practice: Host your own mp3 file. Using a placeholder for now.
const AUDIO_URL = "/S.mp3"; 

enum SceneState {
  LOADING = 1,
  MATRIX = 2,
  STARRY = 3,
  PEAK = 4
}

export default function App() {
  const [currentScene, setCurrentScene] = useState<SceneState>(SceneState.LOADING);
  const [matrixText, setMatrixText] = useState<string>("");
  const [showHeartSilhouette, setShowHeartSilhouette] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startExperience = () => {
    setHasStarted(true);
    if (audioRef.current) {
      audioRef.current.currentTime = 112; // Start at 1:52 as requested
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }

    // Initial timeline for scene transitions
    const tl = gsap.timeline();

    // Scene 1: Loading/Start (immediate after button click)
    tl.to({}, {
      duration: 1,
      onComplete: () => setCurrentScene(SceneState.MATRIX)
    });

    // Scene 2: Matrix Countdown sequence (approx 21s total)
    tl.to({}, {
      duration: 21,
      onComplete: () => setCurrentScene(SceneState.STARRY)
    });
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Handle Matrix Scene text choreography
  useEffect(() => {
    if (currentScene === SceneState.MATRIX) {
      const sequence = [
        { text: "3", duration: 3000 },
        { text: "2", duration: 3000 },
        { text: "1", duration: 3000 },
        { text: "HAPPY", duration: 3000 },
        { text: "BIRTHDAY", duration: 3000 },
        { text: NAME, duration: 3000 },
        { text: "", showHeart: true, duration: 2500 }
      ];

      let delay = 0;
      sequence.forEach((item) => {
        setTimeout(() => {
          setMatrixText(item.text);
          if (item.showHeart) setShowHeartSilhouette(true);
        }, delay);
        delay += item.duration;
      });
    }
  }, [currentScene]);

  return (
    <div className="h-screen w-full bg-black text-white relative overflow-hidden font-sans select-none">
      {/* Audio Control */}
      <button 
        onClick={() => setIsMuted(!isMuted)}
        className="fixed top-6 right-6 z-[100] p-3 bg-white/10 backdrop-blur rounded-full hover:bg-white/20 transition-all border border-white/20"
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      {/* Global Background Audio */}
      <audio 
        ref={audioRef}
        src={AUDIO_URL}
        loop
        preload="auto"
      />

      {/* Watermark */}
      <div className="fixed bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-[100] pointer-events-none opacity-80">
        <span className="text-[8px] sm:text-[10px] tracking-[0.3em] font-bold uppercase text-pink-500 drop-shadow-[0_0_15px_rgba(236,72,153,1)] whitespace-nowrap" style={{ textShadow: "0 0 10px #ff2d95" }}>
          To Farisa, with endless love — Zani
        </span>
      </div>

      <AnimatePresence mode="wait">
        {/* SCENE 1: LOADING & START */}
        {!hasStarted && currentScene === SceneState.LOADING && (
          <motion.div
            key="start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.5, filter: "blur(20px)" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center h-full gap-8 z-50 bg-black"
          >
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute -inset-4 bg-pink-500/20 blur-xl rounded-full"
              />
              <button
                onClick={startExperience}
                className="relative flex items-center gap-3 bg-pink-600 hover:bg-pink-500 text-white px-10 py-5 rounded-full text-xl font-bold transition-all transform hover:scale-110 active:scale-95 shadow-[0_0_30px_rgba(255,45,149,0.5)]"
              >
                <Play fill="white" size={24} />
                START SURPRISE
              </button>
            </div>
            
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="text-pink-400 animate-spin" size={24} />
              <p className="text-[10px] text-gray-500 tracking-[0.4em] uppercase">
                Wait for it...
              </p>
            </div>
          </motion.div>
        )}

        {/* LOADING PLACEHOLDER (Wait for user to click START) */}
        {hasStarted && currentScene === SceneState.LOADING && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-center h-full"
          >
            <Loader2 className="text-pink-400 animate-spin" size={40} />
          </motion.div>
        )}

        {/* SCENE 2: MATRIX COUNTDOWN */}
        {currentScene === SceneState.MATRIX && (
          <motion.div
            key="matrix"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="h-full w-full flex items-center justify-center relative"
          >
            <MatrixRain color="#ff2d95" />
            
            <AnimatePresence mode="wait">
              {matrixText && (
                <motion.h1
                  key={matrixText}
                  initial={{ scale: 0.5, opacity: 0, filter: "blur(10px)" }}
                  animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                  exit={{ scale: 1.5, opacity: 0, filter: "blur(15px)" }}
                  transition={{ type: "spring", stiffness: 120, damping: 15 }}
                  className="text-6xl md:text-9xl font-black text-pink-500 drop-shadow-[0_0_30px_rgba(255,45,149,0.9)] z-10 text-center uppercase"
                  style={{ textShadow: "0 0 40px #ff2d95" }}
                >
                  {matrixText}
                </motion.h1>
              )}

              {showHeartSilhouette && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1.2, opacity: 0.9 }}
                  exit={{ scale: 3, opacity: 0 }}
                  transition={{ duration: 1.5, ease: "circOut" }}
                  className="text-pink-600 z-10"
                >
                  <Heart size={300} fill="currentColor" stroke="none" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* SCENE 3: STARRY INTERLUDE */}
        {currentScene === SceneState.STARRY && (
          <motion.div
            key="starry"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="h-full w-full flex flex-col items-center justify-center relative"
          >
            <StarryBackground />
            
            <div className="relative z-10 flex flex-col items-center w-full max-w-4xl px-4">
              <motion.div
                 initial={{ scale: 0.8, opacity: 0 }}
                 animate={{ scale: 1, opacity: 1 }}
                 exit={{ scale: 1.2, opacity: 0, filter: "blur(20px)" }}
                 transition={{ duration: 1.5, ease: "easeInOut" }}
              >
                <PhotoBook onFinish={() => setCurrentScene(SceneState.PEAK)} />
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* SCENE 4: PEAK HEART GALLERY */}
        {currentScene === SceneState.PEAK && (
          <motion.div
            key="peak"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full relative"
          >
            <StarryBackground />
            
            <HeartGallery />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
