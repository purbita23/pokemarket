// src/pages/ExploreSection.jsx
import SvgCard from "../assets/frame1.svg";
import BgShot from "../assets/bg.png";

export default function ExploreSection() {
  return (
    <section
      id="explore-section"
      className="relative w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${BgShot})` }}
    >
      <div className="pt-24"></div>

      <div className="w-full flex justify-center">
        <img
          src={SvgCard}
          alt="Explore SVG"
          className="h-auto w-[250px] lg:w-[1300px]"
        />
      </div>

      <div className="pb-24"></div>
    </section>
  );
}


