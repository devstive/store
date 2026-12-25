import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function IntroAnimation() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const introTimer = setTimeout(() => {
      setShowIntro(false);
    }, 5000);

    return () => {
      clearTimeout(introTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          initial={{ rotateY: 0, opacity: 1 }}
          exit={{
            rotateY: -100,
            opacity: 0,
            transition: {
              duration: 1.1,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          style={{
            transformOrigin: "left center",
            transformStyle: "preserve-3d",
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#F7F6F4] [perspective:1800px]"
        >
          {/* Background Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#E9D8D5_0%,_#F7F6F4_55%,_#F7F6F4_100%)]" />

          {/* Silk Fabric - Top */}
          <motion.div
            animate={{
              x: [0, 50, -30, 0],
              y: [0, 25, -15, 0],
              rotate: [0, 5, -4, 0],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-40 -left-32 h-[450px] w-[750px] rounded-[50%] bg-gradient-to-br from-[#A66D70]/25 via-[#E6C9C5]/30 to-transparent blur-3xl"
          />

          {/* Silk Fabric - Bottom */}
          <motion.div
            animate={{
              x: [0, -55, 35, 0],
              y: [0, -25, 20, 0],
              rotate: [0, -5, 4, 0],
            }}
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-40 -bottom-48 h-[550px] w-[850px] rounded-[50%] bg-gradient-to-tl from-[#A66D70]/30 via-[#D9B7B3]/20 to-transparent blur-3xl"
          />

          {/* Flowing Fabric */}
          <motion.div
            animate={{
              rotate: [0, 8, -6, 0],
              scale: [1, 1.08, 0.96, 1],
              x: [0, 25, -20, 0],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-[-20%] top-[35%] h-36 w-[140%] -rotate-12 rounded-[100%] bg-gradient-to-r from-transparent via-[#A66D70]/15 to-transparent blur-2xl"
          />

          <motion.div
            animate={{
              rotate: [0, -7, 5, 0],
              scale: [1, 0.95, 1.06, 1],
              x: [0, -20, 25, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-[-20%] top-[55%] h-28 w-[140%] rotate-12 rounded-[100%] bg-gradient-to-r from-transparent via-[#D5B2AE]/30 to-transparent blur-2xl"
          />

          {/* Decorative Soft Light */}
          <motion.div
            animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.3, 1] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A66D70]/10 blur-[100px]"
          />

          {/* Brand Content */}
          <div className="relative z-10 flex flex-col items-center justify-center px-5 text-center">

            {/* Small Brand Label */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="mb-10 text-[9px] font-medium uppercase tracking-[0.55em] text-[#A66D70] sm:text-[11px]"
            >
              The World of Luxury Fashion
            </motion.p>

            {/* Brand Name */}
            <div className="relative flex h-28 items-center justify-center sm:h-36">
              <motion.h1
                initial={{
                  opacity: 0,
                  rotateY: 90,
                  x: -60,
                  scale: 0.85,
                }}
                animate={{
                  opacity: 1,
                  rotateY: 0,
                  x: 0,
                  scale: 1,
                }}
                transition={{
                  duration: 1.1,
                  ease: [0.76, 0, 0.24, 1],
                }}
                style={{
                  transformOrigin: "left center",
                  backfaceVisibility: "hidden",
                }}
                className="whitespace-nowrap font-serif text-6xl font-medium tracking-[0.12em] text-[#202020] sm:text-8xl md:text-9xl"
              >
                KISZRA
              </motion.h1>
            </div>

            {/* Accent Line */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 90, opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="mt-8 h-[1px] bg-[#A66D70]"
            />

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="mt-7 text-[10px] font-light uppercase tracking-[0.4em] text-[#77706D] sm:text-xs"
            >
              Elegance, Redefined
            </motion.p>
          </div>

          {/* Bottom Signature */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-9 text-[8px] uppercase tracking-[0.5em] text-[#A66D70]"
          >
            Designed for Elegance
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default IntroAnimation;