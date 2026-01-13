export default function MixerHeroLeft() {
  return (
    <div className="lg:w-[80%] flex flex-col gap-6">
      <h1 className="text-[#FFCC00] font-inter text-[48px] lg:text-[56px] font-semibold leading-[66px]">
        Privacy <span className="text-white">Mixer</span>
      </h1>

      <p className="text-white text-[24px] leading-[32px]">
        Deposit and withdraw SOL privately using zero-knowledge proofs
      </p>

      <div className="mt-4">
        <h3 className="text-[#FC0] text-[18px] font-inter mb-3">
          ⚠️ Important Security Notes:
        </h3>

        <ul className="list-disc pl-5 space-y-2 text-white text-[14px] leading-[22px]">
          <li>Never share your secret with anyone</li>
          <li>Store your secret in a secure password manager</li>
          <li>Wait for larger anonymity set for better privacy</li>
          <li>Use different addresses for deposit and withdrawal</li>
          <li>Consider using Tor or VPN for additional privacy</li>
        </ul>
      </div>
    </div>
  );
}
