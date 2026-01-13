import React from "react";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import MixerHero from "./components/MixerHero";

export const MixerHome = () => {
  return (
    <div className="relative w-full min-h-screen">
      <Header />
      <MixerHero />
      <Footer />

    </div>
  );
};
