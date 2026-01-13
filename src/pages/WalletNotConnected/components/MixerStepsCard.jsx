import MixerStepItem from "./MixerStepItem";

export default function MixerStepsCard() {
  return (
    <div className="p-8 rounded-3xl bg-white/5 backdrop-blur-[20px] flex flex-col gap-10">
      <MixerStepItem type="deposit" />
      <MixerStepItem type="withdraw" />
    </div>
  );
}
