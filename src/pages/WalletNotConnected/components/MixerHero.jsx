import bgVideo from "../../../assets/banner.mp4";
import MixerHeroLeft from "./MixerHeroLeft";
import MixerStepsCard from "./MixerStepsCard";

export default function MixerHero() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={bgVideo}
        autoPlay
        loop
        muted
      />

      <div className="absolute inset-0 bg-black/80" />

      <div className="relative z-10 flex items-center min-h-screen lg:pt-20 pt-36 pb-12">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <MixerHeroLeft />
          <MixerStepsCard />
        </div>
      </div>
    </section>
  );
}
