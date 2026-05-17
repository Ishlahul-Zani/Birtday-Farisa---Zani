import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export const StarryBackground = () => {
  // Create static stars
  const stars = Array.from({ length: 150 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 2 + 1,
  }));

  // Floating hearts for Scene 3 & 4
  const floatingHearts = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 10,
    size: Math.random() * 15 + 10,
    duration: Math.random() * 10 + 10,
  }));

  return (
    <div id="starry-bg" className="fixed inset-0 bg-black overflow-hidden pointer-events-none z-[-1]">
      {/* Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute bg-white rounded-full opacity-50"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
          }}
        />
      ))}

      {/* Floating Hearts */}
      {floatingHearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute bottom-[-50px] text-pink-400 opacity-20"
          initial={{ y: 0, x: 0 }}
          animate={{
            y: -1200,
            x: [0, 20, -20, 0],
          }}
          transition={{
            y: {
              duration: heart.duration,
              repeat: Infinity,
              ease: "linear",
              delay: heart.delay,
            },
            x: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }
          }}
          style={{
            left: heart.left,
          }}
        >
          <Heart size={heart.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
};
