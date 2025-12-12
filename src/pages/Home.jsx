// src/pages/Home.jsx
import Hero from "./Hero";
import ExploreSection from "./Next";
import SellSection from "./Sell";

export default function Home() {
  return (
    <div className="w-full">

      {/* Hero stays with its own background */}
      <Hero />

      {/* Explore section stays */}
      <ExploreSection />

      {/* ⛔ FIX: REMOVE any background wrapper here */}
      {/* Put SellSection directly */}
      <SellSection />
    </div>
  );
}

