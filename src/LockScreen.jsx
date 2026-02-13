import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LockScreen({ onUnlock }) { 
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("locked"); // locked, checking, success
  const [shake, setShake] = useState(false);
  const [time, setTime] = useState(new Date());
  const SECRET = "iloveyou";

  // Real-time clock for that authentic "Lock Screen" feel
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleUnlock = () => {
    if (password.toLowerCase().trim() === SECRET) {
      setStatus("success");
      // Updated timer to 4.5 seconds to allow for the new sequence
      setTimeout(() => {
        onUnlock(); 
      }, 4500); 
    } else {
      setShake(true);
      setPassword("");
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#0f0506] relative overflow-hidden font-sans text-white">
      
      {/* ❤️ LAYERED BACKGROUND DEPTH */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-900/20 via-black to-black" />

      {/* ❤️ AMBIENT FLOATING HEARTS */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: "110vh" }}
            animate={{ opacity: [0, 0.5, 0], y: "-10vh", x: (Math.random() - 0.5) * 200 }}
            transition={{ duration: 6 + Math.random() * 4, repeat: Infinity, delay: i * 0.8 }}
            className="absolute text-rose-600/30 text-xl"
            style={{ left: `${Math.random() * 100}%` }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {status === "locked" ? (
          <motion.div
            key="lock-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9, filter: "blur(20px)" }}
            className="z-10 flex flex-col items-center px-6 w-full max-w-md"
          >
            {/* REAL TIME CLOCK */}
            <motion.div className="mb-12 text-center">
              <h2 className="text-7xl font-thin tracking-tighter mb-2">
                {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </h2>
              <p className="text-rose-200/60 uppercase tracking-[0.4em] text-xs">
                {time.toLocaleDateString([], { month: 'long', day: 'numeric' })}
              </p>
            </motion.div>

            {/* LOCK ICON WITH HEARTBEAT */}
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                filter: ["drop-shadow(0 0 10px rgba(225,29,72,0.2))", "drop-shadow(0 0 25px rgba(225,29,72,0.6))", "drop-shadow(0 0 10px rgba(225,29,72,0.2))"]
              }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-6xl mb-12"
            >
              🔒
            </motion.div>
            
            <h1 className="text-xl font-light text-rose-100 tracking-[0.2em] uppercase mb-8 text-center">
              Private Access for <span className="font-bold text-rose-500">My Only One</span>
            </h1>
            
            <div className="relative group w-full px-12">
              <motion.input
                animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
                placeholder="Hint:We say this before going to sleep"
                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white text-center focus:outline-none focus:border-rose-500/50 focus:bg-white/10 transition-all placeholder:text-zinc-700 backdrop-blur-sm"
              />
              
              {/* INPUT GLOW LINE */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-rose-500 group-focus-within:w-[60%] transition-all duration-500 shadow-[0_0_15px_#f43f5e]" />
            </div>
            
            <button
              onClick={handleUnlock}
              className="mt-10 px-10 py-3 bg-white/10 hover:bg-rose-600 border border-white/20 hover:border-rose-500 text-white font-medium rounded-full transition-all shadow-xl uppercase tracking-widest text-xs"
            >
              Unlock My Heart
            </button>
          </motion.div>
        ) : (
          /* SUCCESS STATE ANIMATION - ENHANCED SEQUENCE */
          <motion.div
            key="unlocking"
            className="z-50 flex flex-col items-center justify-center"
          >
            {/* TEXT SEQUENCE */}
            <div className="relative h-12 flex items-center justify-center mb-8">
              {[
                { t: "Searching for my world...", d: 0 },
                { t: "Finding the prettiest girl...", d: 1.2 },
                { t: "Accessing my everything...", d: 2.4 },
                { t: "I Love You Always. ❤️", d: 3.6 }
              ].map((msg, i) => (
                <motion.p
                  key={msg.t}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: [0, 1, 0], y: [10, 0, -10] }}
                  transition={{ delay: msg.d, duration: 1.2 }}
                  className="absolute text-rose-200 tracking-widest uppercase text-sm text-center w-80 font-light"
                >
                  {msg.t}
                </motion.p>
              ))}
            </div>

            {/* THE FINAL HEART BLAST */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1, 2, 60] }}
              transition={{ delay: 4, duration: 2, ease: "easeIn" }}
              className="text-8xl text-rose-500"
            >
              ❤️
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}