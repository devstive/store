import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const particles = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  x: `${Math.random() * 100}%`,
  y: `${Math.random() * 100}%`,
  size: Math.random() * 4 + 1,
  duration: Math.random() * 5 + 4,
  delay: Math.random() * 4,
}));

function IntroAnimation() {
  const [showIntro, setShowIntro] = useState(true);
  const [showWelcomeImage, setShowWelcomeImage] = useState(false);

  useEffect(() => {
    const imageTimer = setTimeout(() => {
      setShowWelcomeImage(true);
    }, 2200);

    const introTimer = setTimeout(() => {
      setShowIntro(false);
    }, 8500);

    return () => {
      clearTimeout(imageTimer);
      clearTimeout(introTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          initial={{ opacity: 1, rotateY: 0, scale: 1 }}
          exit={{
            opacity: 0,
            rotateY: -110,
            rotateX: 8,
            scale: 0.85,
            filter: "blur(15px)",
            transition: {
              duration: 1.3,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          style={{
            transformOrigin: "left center",
            transformStyle: "preserve-3d",
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#F7F6F4] [perspective:2000px]"
        >
          {/* Main Background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#E9D8D5_0%,_#F7F6F4_50%,_#F7F6F4_100%)]" />

          {/* Animated Background Glow */}
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.5, 0.2],
              rotate: [0, 90, 180],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A66D70]/20 blur-[130px]"
          />

          {/* Silk Layer 1 */}
          <motion.div
            animate={{
              x: [0, 100, -80, 0],
              y: [0, 60, -40, 0],
              rotate: [0, 15, -10, 0],
              scale: [1, 1.2, 0.9, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -left-48 -top-48 h-[650px] w-[900px] rounded-[50%] bg-gradient-to-br from-[#A66D70]/40 via-[#E6C9C5]/30 to-transparent blur-[90px]"
          />

          {/* Silk Layer 2 */}
          <motion.div
            animate={{
              x: [0, -100, 70, 0],
              y: [0, -60, 50, 0],
              rotate: [0, -15, 10, 0],
              scale: [1, 0.85, 1.2, 1],
            }}
            transition={{
              duration: 13,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-56 -right-48 h-[700px] w-[1000px] rounded-[50%] bg-gradient-to-tl from-[#A66D70]/35 via-[#D9B7B3]/30 to-transparent blur-[100px]"
          />

          {/* Flowing Silk Waves */}
          {[0, 1, 2, 3].map((item) => (
            <motion.div
              key={item}
              animate={{
                x: ["-20%", "15%", "-10%", "-20%"],
                rotate: [item * 5 - 10, item * 5 + 10, item * 5 - 10],
                scaleY: [1, 1.8, 0.8, 1],
              }}
              transition={{
                duration: 9 + item * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item * 0.5,
              }}
              className="absolute left-[-30%] h-24 w-[160%] rounded-[100%] bg-gradient-to-r from-transparent via-[#A66D70]/15 to-transparent blur-2xl"
              style={{ top: `${20 + item * 20}%` }}
            />
          ))}

          {/* Rotating Light Rings */}
          <motion.div
            animate={{ rotate: 360, scale: [1, 1.15, 1] }}
            transition={{
              rotate: { duration: 25, repeat: Infinity, ease: "linear" },
              scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#A66D70]/20 [transform-style:preserve-3d] sm:h-[550px] sm:w-[550px]"
          />

          <motion.div
            animate={{ rotate: -360, scale: [1.1, 0.95, 1.1] }}
            transition={{
              rotate: { duration: 35, repeat: Infinity, ease: "linear" },
              scale: { duration: 7, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#A66D70]/20 sm:h-[680px] sm:w-[680px]"
          />

          {/* Floating Particles */}
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 0.8, 0.2, 0.9, 0],
                scale: [0, 1, 1.5, 0.5, 0],
                y: [0, -70, -120],
                x: [0, 20, -15],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                left: particle.x,
                top: particle.y,
                width: particle.size,
                height: particle.size,
              }}
              className="absolute rounded-full bg-[#A66D70] shadow-[0_0_12px_rgba(166,109,112,0.8)]"
            />
          ))}

          {/* Moving Light Beam */}
          <motion.div
            initial={{ x: "-150%", opacity: 0 }}
            animate={{
              x: ["-150%", "150%"],
              opacity: [0, 0.7, 0],
            }}
            transition={{
              duration: 5,
              delay: 2.5,
              repeat: Infinity,
              repeatDelay: 1,
              ease: "easeInOut",
            }}
            className="absolute inset-y-0 left-0 z-20 w-[35%] skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/50 to-transparent blur-2xl"
          />

          {/* Center Energy Glow */}
          <motion.div
            animate={{
              opacity: [0.2, 0.7, 0.3],
              scale: [0.8, 1.5, 0.8],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A66D70]/30 blur-[100px] sm:h-96 sm:w-96"
          />

          {/* Welcome Image */}
          <div className="relative z-30 flex h-full w-full items-center justify-center px-3 sm:px-6">
            <AnimatePresence mode="wait">
              {showWelcomeImage && (
                <motion.div
                  key="welcome-image"
                  initial={{
                    opacity: 0,
                    rotateX: 90,
                    rotateY: -60,
                    rotateZ: -12,
                    scale: 0.2,
                    filter: "blur(35px) brightness(2)",
                  }}
                  animate={{
                    opacity: 1,
                    rotateX: [90, -15, 8, 0],
                    rotateY: [-60, 20, -8, 0],
                    rotateZ: [-12, 4, -2, 0],
                    scale: [0.2, 1.15, 0.95, 1],
                    filter: [
                      "blur(35px) brightness(2)",
                      "blur(10px) brightness(1.5)",
                      "blur(0px) brightness(1)",
                    ],
                  }}
                  transition={{
                    duration: 2.4,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    transformPerspective: 1600,
                    transformStyle: "preserve-3d",
                  }}
                  className="relative flex w-full items-center justify-center"
                >
                  {/* Image Glow */}
                  <motion.div
                    animate={{
                      opacity: [0.3, 0.9, 0.4],
                      scale: [0.8, 1.4, 0.8],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute h-52 w-52 rounded-full bg-[#A66D70]/40 blur-[90px] sm:h-80 sm:w-80"
                  />

                  {/* Image Shadow Ring */}
                  <motion.div
                    animate={{
                      rotate: 360,
                      scale: [1, 1.08, 1],
                    }}
                    transition={{
                      rotate: {
                        duration: 18,
                        repeat: Infinity,
                        ease: "linear",
                      },
                      scale: {
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                    className="absolute h-[85vw] w-[85vw] max-w-[600px] rounded-full border border-[#A66D70]/20 shadow-[0_0_60px_rgba(166,109,112,0.15)]"
                  />

                  {/* Main Image */}
                  <motion.img
                    src="/kiszra-intro.png"
                    alt="KISZRA"
                    animate={{
                      y: [0, -12, 0],
                      scale: [1, 1.025, 1],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative z-10 h-auto w-[96vw] max-w-[1000px] object-contain drop-shadow-[0_25px_55px_rgba(166,109,112,0.4)] sm:w-[90vw] md:max-w-[1100px]"
                  />

                  {/* Image Light Sweep */}
                  <motion.div
                    initial={{ x: "-150%", opacity: 0 }}
                    animate={{
                      x: ["-150%", "150%"],
                      opacity: [0, 0.8, 0],
                    }}
                    transition={{
                      duration: 2.5,
                      delay: 2.8,
                      repeat: Infinity,
                      repeatDelay: 1.5,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[30%] skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/70 to-transparent blur-xl"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Cinematic Vignette */}
          <div className="pointer-events-none absolute inset-0 z-40 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(80,45,45,0.08)_100%)]" />

          {/* Final Light Flash */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0, 0.35, 0],
            }}
            transition={{
              duration: 1.5,
              delay: 2.1,
              ease: "easeOut",
            }}
            className="pointer-events-none absolute inset-0 z-50 bg-white"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default IntroAnimation;