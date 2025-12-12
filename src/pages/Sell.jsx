// src/pages/SellSection.jsx
import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";

import Bunny from "../assets/bunny.svg";
import Booster from "../assets/sidecard.svg";

const HEADER_HEIGHT = 74; // adjust if your header height is different

export default function SellSection() {
  const panelControls = useAnimation();
  const contentControls = useAnimation();
  const cardControls = useAnimation();

  useEffect(() => {
    let cancelled = false;

    (async () => {
      await panelControls.start("variant1"); // black

      await new Promise((r) => setTimeout(r, 450)); // pause

      if (cancelled) return;
      await panelControls.start("variant2"); // white

      if (cancelled) return;
      await contentControls.start("visible"); // text + bunny

      if (cancelled) return;
      await cardControls.start("arrive"); // card
    })();

    return () => (cancelled = true);
  }, []);

  // Background animation
  const panelVariants = {
    variant1: { backgroundColor: "#111111" },
    variant2: {
      backgroundColor: "#ffffff",
      transition: { duration: 0.6, ease: "easeInOut" },
    },
  };

  // Pink semicircle
  const semicircleVariants = {
    variant1: { x: 0, opacity: 1 },
    variant2: { x: 36, opacity: 0.12, transition: { duration: 0.5 } },
  };

  // Content fade
  const contentVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  };

  // Card animation
  const cardVariants = {
    hidden: { opacity: 0, x: 160, rotate: 8, scale: 0.96 },
    arrive: {
      opacity: 1,
      x: 0,
      rotate: -6,
      scale: 1,
      transition: { type: "spring", mass: 1, stiffness: 100, damping: 15 },
    },
  };

  return (
    <motion.section
      style={{
        minHeight: `calc(100vh - ${HEADER_HEIGHT}px)`,
        marginTop: `${HEADER_HEIGHT}px`,
      }}
      className="relative w-full flex items-center overflow-hidden"
      initial="variant1"
      animate={panelControls}
      variants={panelVariants}
    >
      {/* Pink semicircle decoration */}
      <motion.div
        className="absolute right-0 top-0 bottom-0 w-[320px] bg-red-600 rounded-l-full"
        variants={semicircleVariants}
        initial="variant1"
        animate={panelControls}
        aria-hidden
      />

      {/* MAIN CONTENT */}
      <motion.div
        className="relative z-10 px-6 md:px-12 w-full max-w-[1180px] mx-auto"
        variants={contentVariants}
        initial="hidden"
        animate={contentControls}
      >
        {/* 3 COLUMN LAYOUT:
            [BUNNY]  [CENTERED TEXT]  [CARD] 
        */}
        <div className="grid grid-cols-[auto_1fr_auto] gap-8 items-center py-12">

          {/* LEFT — Bunny */}
          <div className="flex justify-center">
            <img src={Bunny} alt="bunny" className="w-28 md:w-36" />
          </div>

          {/* CENTER — TEXT BLOCK (perfectly centered) */}
          <div className="flex flex-col items-center text-center gap-6">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              SELL YOUR <br /> COLLECTIONS
            </h2>

            <p className="text-sm md:text-base text-gray-600 max-w-sm">
              Lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum.
            </p>

            <button className="px-5 py-2 border rounded-md bg-white/90 text-gray-900 shadow-sm text-sm hover:bg-white">
              SELL NOW
            </button>
          </div>

          {/* RIGHT — Card */}
          <div className="flex justify-center md:justify-end items-start">
            <div
              className="relative overflow-hidden rounded-md"
              style={{ width: 260, height: 380 }}
            >
              <motion.img
                src={Booster}
                alt="card"
                variants={cardVariants}
                initial="hidden"
                animate={cardControls}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: "340%", // crop out card whitespace
                  height: "auto",
                  transformOrigin: "center center",
                  backfaceVisibility: "hidden",
                }}
                draggable={false}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}
