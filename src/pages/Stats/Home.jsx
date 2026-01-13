import React from "react";
import bgVideo from "../../assets/banner.mp4";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import PrivacyGuidelinesAccordion from "./components/accordion";
import AnonymitySection from "./components/AnonymitySection";
import { RecentActivity } from "./components/recentActivity";

export const Stats = () => {
  return (
    <div className="relative w-full min-h-screen">
      <Header />

      {/* Hero Section with Background Video */}
      <section className="relative w-full min-h-screen overflow-hidden">
        {/* Background Video */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={bgVideo}
          autoPlay
          loop
          muted
        />

        {/* Overlay */}
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            background:
              "linear-gradient(0deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.8) 100%)",
          }}
        ></div>

        {/* Hero Content */}
        <div className="relative z-10 flex items-center h-full lg:pt-24 pt-37.5 pb-12">
          <div className="container mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="w-full flex flex-col gap-6">
              <h1 className="text-[#FFCC00] font-inter lg:text-[56px] text-[48px] font-semibold leading-16.5">
                Mixer
                <span className="text-white"> Statistics</span>
              </h1>

              <p className="text-white font-inter text-[24px] font-normal leading-[32px]">
                Real-time privacy metrics and anonymity sets
              </p>

              <div className="block gap-4 mt-4">
                <PrivacyGuidelinesAccordion />
              </div>
            </div>

            <div className="w-full">
              <div className="relative group">
                <div className="flex flex-col p-8 gap-8 rounded-3xl bg-white/5 backdrop-blur-[20px]">
                  <AnonymitySection />
                </div>
                <div className="flex mt-7.5 flex-col p-8 gap-8 rounded-3xl bg-white/5 backdrop-blur-[20px]">
                  <RecentActivity />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Assuming it's not fixed; if it is, remove position: fixed in Footer component */}
      <Footer />
    </div>
  );
};
