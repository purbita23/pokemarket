// src/pages/Hero.jsx
import { Link } from "react-router-dom";
import HeroBg from "../assets/bg11.svg";
import CardImg from "../assets/ycard.svg";

export default function Hero() {
  // scroll handler
  const scrollToNext = () => {
    const el = document.getElementById("explore-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative min-h-screen w-full bg-cover bg-center overflow-visible"
      aria-label="Hero"
      style={{ backgroundImage: `url(${HeroBg})` }}
    >
      {/* Title */}
      <h1
        aria-hidden
        className="absolute pointer-events-none flex flex-col gap-[0.05rem] leading-[0.96] text-white 
                   top-[64px] left-[24px] text-[56px] 
                   md:top-[80px] md:left-[36px] md:text-[72px] 
                   lg:top-[150px] lg:left-[250px] lg:text-[100px]"
        style={{
          textShadow:
            "0 6px 12px rgba(0,0,0,0.55), 0 2px 4px rgba(0,0,0,0.35)",
          fontFamily: "'Braah One', sans-serif",
          fontWeight: 400,
          zIndex: 20,
        }}
      >
        <span className="block whitespace-nowrap">THE</span>
        <span className="block whitespace-nowrap">POKEMARKET</span>
      </h1>

      {/* Tagline */}
      <div
        role="note"
        aria-label="Tagline"
        className="text-white leading-none px-3 
                   top-[64px] left-[24px] text-[20px] 
                   sm:relative sm:mt-3 sm:ml-6 sm:w-auto 
                   md:absolute md:top-[320px] md:left-[48px] md:text-[24px] md:w-[calc(100%-96px)] 
                   lg:top-[420px] lg:left-[400px] lg:text-[32px] lg:w-[482px]"
        style={{ fontFamily: "'Braah One', sans-serif", zIndex: 22 }}
      >
        Your marketplace to buy sell and trade cards
      </div>

      {/* Featured card */}
      <div
        className="absolute z-40 p-2 rounded-[14px] bg-white/6 backdrop-blur-sm 
                   shadow-[0_12px_28px_rgba(0,0,0,0.24)] 
                   transition-transform duration-180 ease-in-out
                   top-[96px] right-[64px] 
                   md:top-[84px] md:right-[40px] 
                   lg:top-[96px] lg:right-[64px]"
      >
        <Link
          to="/card/pikachu"
          aria-label="Open Pikachu card details"
          className="block w-[340px] rounded-[12px] overflow-hidden 
                     shadow-[0_6px_18px_rgba(0,0,0,0.18)] 
                     transition duration-180 ease-in-out 
                     focus:outline-none focus:ring-4 focus:ring-[rgba(100,150,255,0.18)]"
        >
          <img
            src={CardImg}
            alt="Pikachu card"
            className="w-full h-auto block rounded-[8px]"
          />
        </Link>
      </div>

      {/* Scroll Down button → scrolls to explore section */}
      <button
        onClick={scrollToNext}
        className="absolute left-1/2 -translate-x-1/2 bottom-10 
                   flex flex-col items-center 
                   bg-transparent border-0 cursor-pointer text-white"
        style={{ fontFamily: "'Josefin Sans', sans-serif", zIndex: 10 }}
      >
        <span className="text-[16px] leading-[0.96]">SCROLL DOWN</span>
        <span className="text-[26px] mt-1 opacity-90 animate-bounce">v</span>
      </button>
    </section>
  );
}
