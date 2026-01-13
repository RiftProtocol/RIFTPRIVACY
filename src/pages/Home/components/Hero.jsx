import bgvideo from "../../../assets/banner.mp4";
import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <section className="relative w-full h-auto">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src={bgvideo}
        autoPlay
        loop
        muted
      />

      <div className="absolute inset-0 bg-black/80" />

      <div className="relative z-10 pt-[150px]">
        <HeroContent />
      </div>
    </section>
  );
}
