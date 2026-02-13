import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function ValentineFlow() {
  const [step, setStep] = useState("ask");
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [timeTogether, setTimeTogether] = useState({
    y: 1,
    m: 9,
    w: 4,
    d: 0,
    s: 0,
  });

  const letter =
    "To my [Erika/Baby],\n\n" +
    "They say home is a place, but for me, it’s a person—it’s you. " +
    "In a world that never stops moving, you are my favorite kind of quiet.\n\n" +
    "I love the way on how we laugh without minding the people around us, " +
    "and how you make even the simplest days feel like a celebration. " +
    "You aren't just my partner; you're my anchor and my greatest adventure.\n\n" +
    "Thank you for choosing me every single day. My heart is yours, forever.\n" +
    "Happy Valentine’s Day, my babyyyyy! 🌹";

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeTogether((prev) => ({ ...prev, s: prev.s + 1 }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isEnvelopeOpen) {
      let i = 0;
      const t = setInterval(() => {
        setTyped(letter.slice(0, i));
        i++;
        if (i > letter.length) clearInterval(t);
      }, 40);
      return () => clearInterval(t);
    }
  }, [isEnvelopeOpen]);

  const handleYesClick = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#be123c", "#fda4af", "#ffffff"],
    });
    setStep("bouquet");
  };

  const moveNoButton = () => {
    setNoPos({ x: Math.random() * 300 - 150, y: Math.random() * 200 - 100 });
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#0f0506] font-sans text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-900/40 via-black to-black" />

      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: "110vh", rotate: 360, opacity: [0, 0.7, 0] }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute text-xl md:text-2xl"
            style={{ left: `${Math.random() * 100}vw` }}
          >
            {i % 2 === 0 ? "🌸" : "❤️"}
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === "ask" && (
          <motion.div
            key="ask"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -50 }}
            className="relative z-10 flex h-screen flex-col items-center justify-center text-center px-4"
          >
            <motion.div
              animate={{ y: [0, -15, 0], scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="text-8xl mb-8 filter drop-shadow-[0_0_20px_rgba(225,29,72,0.5)]"
            >
              🧸
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-light mb-12 text-white tracking-widest uppercase">
              Will you be my <br />
              <span className="font-black text-rose-500 drop-shadow-[0_0_10px_rgba(225,29,72,0.8)]">
                Valentine?
              </span>
            </h1>
            <div className="flex flex-col md:flex-row gap-6 relative min-w-[300px] justify-center items-center">
              <button
                onClick={handleYesClick}
                className="px-14 py-5 bg-rose-600 text-white rounded-full text-2xl font-bold shadow-[0_0_30px_rgba(225,29,72,0.4)] hover:bg-rose-500 hover:scale-110 transition-all duration-300 active:scale-95"
              >
                YES! 💞
              </button>
              <motion.button
                animate={{ x: noPos.x, y: noPos.y }}
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                className="px-8 py-3 bg-white/5 border border-white/10 backdrop-blur-md rounded-full text-zinc-400 text-sm hover:bg-white/10"
              >
                No 😅
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === "bouquet" && (
          <motion.div
            key="bouquet"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="relative z-10 flex flex-col items-center justify-center h-screen w-full text-center px-6"
          >
            <motion.h2 className="text-2xl md:text-3xl font-serif italic mb-10 text-rose-100 drop-shadow-md">
              A bouquet of Hiro, just for you... 💐
            </motion.h2>

            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [2, -2, 2],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative p-1 bg-gradient-to-tr from-rose-400 to-rose-100 shadow-[0_0_30px_rgba(225,29,72,0.3)] rounded-2xl"
            >
              <div className="bg-black/20 rounded-[inherit] p-2">
                <img
                  src="/flow.png"
                  className="w-64 md:w-80 rounded-lg"
                  alt="Main Flower"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-rose-600 text-white p-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] px-5 shadow-lg">
                Exclusive
              </div>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => setStep("letter")}
              className="mt-14 px-10 py-4 bg-white/10 border border-white/20 text-white font-bold rounded-full shadow-xl hover:bg-rose-600 transition-all uppercase tracking-widest text-xs"
            >
              Open My Letter →
            </motion.button>
          </motion.div>
        )}

        {step === "letter" && (
          <motion.div
            key="letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 flex h-screen w-full items-center justify-center p-6"
          >
            <div className="absolute inset-0 pointer-events-none hidden md:block">
              {["/1.jpg", "/2.jpg", "/3.jpg", "/4.jpg", "/5.jpg", "/6.jpg"].map(
                (photo, i, arr) => {
                  const isLeftSide = i < arr.length / 2;
                  const horizontalPosition = isLeftSide
                    ? `${5 + i * 6}%`
                    : `${75 + (i - arr.length / 2) * 6}%`;
                  return (
                    <motion.div
                      key={i}
                      animate={{
                        y: [0, i % 2 === 0 ? -20 : 20, 0],
                        rotate: [i * 3, i * -3, i * 3],
                      }}
                      transition={{
                        duration: 4 + i,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute p-1 bg-gradient-to-b from-rose-100 via-white to-rose-200 shadow-[0_10px_25px_rgba(0,0,0,0.4)] w-32 h-40 overflow-hidden rounded-sm border-b-[12px] border-white/80"
                      style={{
                        left: horizontalPosition,
                        top: `${20 + (i % 3) * 25}%`,
                      }}
                    >
                      <img
                        src={photo}
                        className="w-full h-full object-cover rounded-sm"
                        alt="Memory"
                      />
                    </motion.div>
                  );
                },
              )}
            </div>

            <div className="flex flex-col items-center justify-center w-full z-10">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-8 flex gap-3"
              >
                {[
                  { l: "Yrs", v: timeTogether.y },
                  { l: "Mos", v: timeTogether.m },
                  { l: "Wks", v: timeTogether.w },
                  { l: "Days", v: timeTogether.d },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-black/40 backdrop-blur-xl p-3 rounded-2xl border border-rose-500/30 w-16 md:w-20 shadow-2xl text-center"
                  >
                    <div className="text-xl md:text-2xl font-black text-rose-500">
                      {item.v}
                    </div>
                    <div className="text-[9px] uppercase tracking-tighter text-zinc-500">
                      {item.l}
                    </div>
                  </div>
                ))}
              </motion.div>

              {!isEnvelopeOpen ? (
                <motion.div
                  whileHover={{ scale: 1.05, rotate: -1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsEnvelopeOpen(true)}
                  className="cursor-pointer relative w-80 h-52 bg-[#8a1a24] rounded-b-2xl shadow-[0_30px_60px_rgba(0,0,0,0.6)] flex items-center justify-center border border-white/10 overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 w-0 h-0 border-l-[160px] border-l-transparent border-r-[160px] border-r-transparent border-t-[110px] border-t-[#a8242f] group-hover:border-t-[#c42d3a] transition-colors" />
                  <div className="absolute top-0 left-0 w-full h-full border-b-[10px] border-white/5 pointer-events-none" />

                  <div className="z-20 w-16 h-16 bg-rose-600 rounded-full flex items-center justify-center shadow-xl border-4 border-[#72141c]">
                    <span className="text-3xl filter drop-shadow-md group-hover:scale-110 transition-transform">
                      💌
                    </span>
                  </div>

                  <p className="absolute bottom-4 text-white/40 font-serif italic text-[10px] tracking-widest uppercase">
                    Tap to open my heart
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="w-full max-w-lg bg-[#120a0b]/95 backdrop-blur-2xl p-8 md:p-12 rounded-[2rem] shadow-[0_0_50px_rgba(225,29,72,0.3)] border border-rose-500/40 max-h-[60vh] overflow-y-auto custom-scrollbar"
                >
                  <p className="whitespace-pre-line text-lg text-rose-100 font-serif italic leading-relaxed">
                    {typed}
                    <span className="animate-pulse text-rose-500">|</span>
                  </p>
                  {typed.length >= letter.length && (
                    <motion.button
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      onClick={() => setStep("final")}
                      className="mt-10 px-10 py-3 bg-rose-600 text-white font-bold rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-rose-500 shadow-lg"
                    >
                      See Your Prize
                    </motion.button>
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {step === "final" && (
          <motion.div
            key="final"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="z-10 flex h-screen items-center justify-center p-6 text-center"
          >
            <div className="relative w-full max-w-sm bg-gradient-to-br from-yellow-200 via-yellow-500 to-yellow-700 p-1 rounded-[3rem] shadow-[0_0_70px_rgba(234,179,8,0.3)]">
              <div className="bg-zinc-950 rounded-[2.85rem] p-10 relative overflow-hidden">
                <h4 className="text-yellow-500 tracking-[0.3em] font-black text-[10px] mb-6 uppercase">
                  VIP PASS
                </h4>
                <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-100 to-yellow-600 mb-8 italic">
                  GOLDEN TICKET
                </h2>
                <div className="space-y-4 text-left text-sm mb-10 text-zinc-400">
                  <p>✨ Exclusive Dinner Date</p>
                  <p>✨ Unlimited Hugs & Kisses</p>
                  <p>✨ Valid for: Forever</p>
                </div>
                <div className="py-4 border border-yellow-600/30 rounded-xl bg-yellow-500/5 text-yellow-500 font-mono font-bold">
                  LOVE-{timeTogether.y}Y-FOREVER
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
