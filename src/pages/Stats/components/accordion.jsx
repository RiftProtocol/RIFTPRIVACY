"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function PrivacyGuidelinesAccordion() {
  const [open, setOpen] = useState(false);

  // Desktop open, mobile closed
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setOpen(mq.matches);

    const handler = (e) => setOpen(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Card */}
      <div className="flex flex-col items-start gap-8 p-8 rounded-[24px] bg-white/5 backdrop-blur-[20px] border border-white/10">
        
        {/* Header */}
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between"
        >
          <h2 className="text-white font-semibold text-[24px] leading-[32px] font-inter">
            Privacy Guidelines
          </h2>

          <ChevronDown
            className={`h-5 w-5 text-white transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Accordion Content */}
        <div
          className={`grid w-full transition-all duration-300 ease-in-out ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden flex flex-col gap-8 w-full">
            
            {/* Best Practices */}
            <section className="flex flex-col gap-4">
              <h3 className="text-white font-semibold text-[18px] leading-[26px] font-inter">
                Best Practices
              </h3>
              <ul className="flex flex-col gap-2 pl-5 list-disc text-white text-[14px] leading-[22px] font-inter">
                <li>Wait 24–48 hours between deposit and withdrawal</li>
                <li>Use pools with 50+ deposits for good anonymity</li>
                <li>Use relayer for maximum privacy</li>
                <li>Never reuse withdrawal addresses</li>
              </ul>
            </section>

            <hr className="border-white/10 w-full" />

            {/* Security Tips */}
            <section className="flex flex-col gap-4">
              <h3 className="text-white font-semibold text-[18px] leading-[26px] font-inter">
                Security Tips
              </h3>
              <ul className="flex flex-col gap-2 pl-5 list-disc text-white text-[14px] leading-[22px] font-inter">
                <li>Store notes offline in encrypted storage</li>
                <li>Use Tor browser for additional privacy</li>
                <li>Clear browser history after using mixer</li>
                <li>Don’t deposit/withdraw round numbers</li>
              </ul>
            </section>

            <hr className="border-white/10 w-full" />

            {/* Never Do This */}
            <section className="flex flex-col gap-4">
              <h3 className="text-white font-semibold text-[18px] leading-[26px] font-inter">
                Never Do This
              </h3>
              <ul className="flex flex-col gap-2 pl-5 list-disc text-white text-[14px] leading-[22px] font-inter">
                <li>Share your note with anyone</li>
                <li>Withdraw to the same address you deposited from</li>
                <li>Use public WiFi without VPN</li>
                <li>Mix amounts that can identify you</li>
              </ul>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}
