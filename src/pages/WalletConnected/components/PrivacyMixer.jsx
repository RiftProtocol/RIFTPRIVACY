import { Footer } from "../../../components/Footer.jsx"
import { Header } from "../../../components/Header.jsx"
import { DepositWithdrawForm } from "./DepositWithdrawForm.jsx"
import bgVideo from "../../../assets/banner.mp4"

export function PrivacyMixer() {
  return (
    <div className="relative w-full min-h-screen">
      <Header />

      <section className="relative w-full min-h-screen">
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
   

        <div className="relative z-10 flex items-center min-h-screen lg:pt-20 pt-37.5 lg:pb-8 pb-12">
          <div className="container mx-auto lg:px-4 px-6  grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:w-[80%] w-full flex flex-col gap-4 sm:gap-5 md:gap-6">
              <h1 className="text-[#FFCC00] font-inter lg:text-[56px] text-[48px] font-semibold leading-tight sm:leading-[1.2] md:leading-[66px]">
                Privacy
                <span className="text-white"> Mixer</span>
              </h1>

              <p className="text-white font-inter text-lg sm:text-xl md:text-[24px] font-normal leading-relaxed sm:leading-[1.4] md:leading-[32px]">
                Deposit and withdraw SOL privately using zero-knowledge proofs
              </p>

              <div className="flex flex-col gap-3 sm:gap-4 mt-2 sm:mt-4">
                <h3 className="text-[#FC0] text-base sm:text-[18px] font-inter">⚠️ Important Security Notes:</h3>
                <ul className="list-disc pl-5 mt-2 sm:mt-[15px] text-white font-inter text-sm sm:text-[14px] font-normal leading-relaxed sm:leading-[22px] space-y-1.5 sm:space-y-2">
                  <li>Never share your secret with anyone</li>
                  <li>Store your secret in a secure password manager</li>
                  <li>Wait for larger anonymity set for better privacy</li>
                  <li>Use different addresses for deposit and withdrawal</li>
                  <li>Consider using Tor or VPN for additional privacy</li>
                </ul>
              </div>
            </div>

            <div className="w-full">
              <DepositWithdrawForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
