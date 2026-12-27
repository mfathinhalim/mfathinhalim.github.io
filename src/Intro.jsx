
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Screenshoot from "./Screenshoot";

function Intro() {
  const [showContact, setShowContact] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const audioOpenRef = useRef(null);
  const audioCloseRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleToggleContact = () => {
    if (!showContact && audioOpenRef.current) {
      audioOpenRef.current.currentTime = 0;
      audioOpenRef.current.play().catch(() => {});
    }

    setShowContact((prev) => !prev);
  };

  const handleCloseContact = () => {
    if (audioCloseRef.current) {
      audioCloseRef.current.currentTime = 0;
      audioCloseRef.current.play().catch(() => {});
    }

    setShowContact(false);
  };

  return (
    <>
      {isMobile ? (
        <IntroMobile onCheckNow={handleToggleContact} />
      ) : (
        <IntroDesktop onCheckNow={handleToggleContact} />
      )}

      {/* WORKSPACE MODAL */}
      {showContact && (
        <section className="fixed inset-0 flex items-center justify-center z-[9999] bg-zinc-950/40 backdrop-blur-sm p-4">
          <div className="rounded-xl shadow-2xl border border-zinc-200 dark:border-zinc-800 bg-white h-[90vh] w-[95vw] md:w-[90vw] overflow-hidden">
            <div className="flex justify-between items-center bg-zinc-900 dark:bg-zinc-950 p-4">
              <p className="text-zinc-200 text-xs font-medium tracking-wide font-mono">
                WORKSPACE // My Journey
              </p>

              <button
                onClick={handleCloseContact}
                className="w-5 h-5 bg-red-500/80 hover:bg-red-500 rounded-full transition flex items-center justify-center text-[10px] text-zinc-950 font-bold"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <div className="h-[calc(90vh-48px)] bg-white dark:bg-[#060b04]">
              <iframe
                src="/journey/"
                title="Journey Exploration Portal"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </section>
      )}

      <audio ref={audioOpenRef} src="/Sounds/open2.mp3" preload="auto" />
      <audio ref={audioCloseRef} src="/Sounds/close.mp3" preload="auto" />
    </>
  );
}

// ==========================================
// DESKTOP VERSION
// ==========================================
function IntroDesktop({ onCheckNow }) {
  const screenshots = [
    "/Screenshot/Screenshot (7).png",
    "/Screenshot/Screenshot (6).png",
    "/Screenshot/Screenshot (2).png",
    "/Screenshot/Screenshot (3).png",
    "/Screenshot/Screenshot (17).png",
  ];

  return (
    <div className="w-full py-10">
      <div className="relative w-full bg-black dark:bg-[#edf6ea] overflow-hidden">

        {/* SCREENSHOT COLLAGE */}
        <div className="p-6 h-[50vh]">
          <div className="grid grid-cols-4 grid-rows-2 gap-4 h-full">

            {/* MAIN IMAGE */}
            <div className="col-span-2 row-span-2 overflow-hidden border border-white/10 dark:border-black/10">
              <img
                src={screenshots[0]}
                alt="Project showcase"
                className="w-full h-full object-cover"
              />
            </div>

            {/* SECOND IMAGE */}
            <div className="col-span-2 overflow-hidden border border-white/10 dark:border-black/10">
              <img
                src={screenshots[1]}
                alt="Project screenshot"
                className="w-full h-full object-cover"
              />
            </div>

            {/* THIRD IMAGE */}
            <div className="overflow-hidden border border-white/10 dark:border-black/10">
              <img
                src={screenshots[2]}
                alt="Project screenshot"
                className="w-full h-full object-cover"
              />
            </div>

            {/* FOURTH IMAGE */}
            <div className="overflow-hidden border border-white/10 dark:border-black/10">
              <img
                src={screenshots[3]}
                alt="Project screenshot"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </div>

        {/* TEXT PANEL */}
        <div className="w-full p-10 flex flex-row items-center justify-between gap-6 bg-black text-white dark:text-black dark:bg-[#edf6ea] dark:border-zinc-800">

          <div className="text-left max-w-xl">
            <h2 className="text-4xl font-bold dark:text-zinc-900">
              My Journey of Programming
            </h2>

            <p className="opacity-60 mt-3 text-lg dark:text-zinc-700 leading-relaxed">
              A structured collection of apps, responsive UI experiments,
              and core architectural challenges built over my timeline.
            </p>
          </div>

          <button
            onClick={onCheckNow}
            className="group relative overflow-hidden bg-[#edf6ea] text-black dark:bg-black dark:text-[#edf6ea] border border-black px-7 py-3.5 text-sm font-medium rounded-full transition-all duration-300 hover:bg-transparent hover:text-black hover:-translate-y-1 shadow-md"
          >
            <span className="absolute -top-5 left-1/2 w-32 h-32 -translate-x-1/2 scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 pointer-events-none sparkle" />
            Check Now ↗
          </button>

        </div>
      </div>
    </div>
  );
}
// ==========================================
// MOBILE VERSION
// ==========================================
function IntroMobile({ onCheckNow }) {
  return (
    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="bg-[#edf6ea] rounded-3xl overflow-hidden w-screen my-8 shadow-lg"
    >
      <Screenshoot />

      <div className="px-5 py-8 text-center">
        <h2 className="text-2xl font-bold text-zinc-900">
          My Journey of Programming
        </h2>

        <p className="opacity-60 mt-3 mb-6 text-sm text-zinc-700 max-w-xs mx-auto leading-relaxed">
          A collection of apps, experiments, and challenges I've built over time.
        </p>

        <button
          onClick={onCheckNow}
          className="group relative overflow-hidden bg-black text-[#edf6ea] border border-black px-6 py-3 text-sm font-medium rounded-full transition-all duration-300 hover:bg-transparent hover:text-black hover:-translate-y-1 active:scale-95"
        >
          <span className="absolute -top-5 left-1/2 w-32 h-32 -translate-x-1/2 scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 pointer-events-none sparkle" />
          Check Now
        </button>
      </div>
    </motion.div>
  );
}

export default Intro;
