export function DepositWithdrawForm() {
  return (
    <div className="relative group">
      <div className="flex flex-col p-6 sm:p-8 gap-6 sm:gap-8 rounded-3xl bg-white/5 backdrop-blur-[20px]">
        <div className="transition-colors flex flex-col gap-4 sm:gap-6">
          <div className="flex gap-3 sm:gap-4">
            <span className="w-8 h-8 flex justify-center items-center gap-2.5 px-2.75 py-1 rounded-[20px] bg-white/10 aspect-square flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="16" viewBox="0 0 14 16" fill="none">
                <path
                  d="M6.04945 0.941181C6.04945 0.421381 6.47503 2.19638e-08 7 0C7.52497 -4.70677e-10 7.95055 0.421381 7.95055 0.941181V12.7864L12.377 8.40353C12.7482 8.03603 13.3504 8.03599 13.7216 8.40353C14.0928 8.77107 14.0928 9.36732 13.7216 9.73488L7.67207 15.7243C7.30086 16.0919 6.69914 16.0919 6.32793 15.7243L0.278385 9.73488C-0.0927781 9.36732 -0.0928116 8.77107 0.278385 8.40353C0.649581 8.03599 1.25177 8.03603 1.62299 8.40353L6.04945 12.7864V0.941181Z"
                  fill="#FFCC00"
                />
              </svg>
            </span>
            <h5 className="text-white font-inter text-lg sm:text-[24px] font-normal leading-6 sm:leading-8">Deposit</h5>
          </div>
          <div>
            <div className="flex flex-col gap-2 w-full">
              <label className="text-[#BABABA] font-inter text-[12px] leading-[12px] font-normal">Amount (SOL)</label>

              <input
                type="text"
                placeholder="Enter amount"
                className="w-full rounded-[8px] bg-white/10 px-[16px] py-[12px] text-white text-[12px] leading-[12px] font-medium font-inter outline-none placeholder:text-white placeholder:text-[12px] placeholder:leading-[12px] placeholder:font-medium"
              />
              <button className="w-full mt-[16px] rounded-[8px] bg-[#FFCC00] px-[16px] py-[12px] flex items-center justify-center gap-[8px] text-black font-inter text-[12px] leading-[12px] font-semibold transition hover:opacity-90 active:scale-[0.98]">
                Make deposit
              </button>
            </div>
          </div>
        </div>

        <div className="transition-colors flex flex-col gap-4 sm:gap-6">
          <div className="flex gap-3 sm:gap-4">
            <span className="w-8 h-8 flex justify-center items-center gap-2.5 px-2.75 py-1 rounded-[20px] bg-white/10 aspect-square flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="16" viewBox="0 0 14 16" fill="none">
                <path
                  d="M6.04945 15.0588C6.04945 15.5786 6.47503 16 7 16C7.52497 16 7.95055 15.5786 7.95055 15.0588V3.21364L12.377 7.59647C12.7482 7.96397 13.3504 7.96401 13.7216 7.59647C14.0928 7.22893 14.0928 6.63268 13.7216 6.26512L7.67207 0.275664C7.30086 -0.0918884 6.69914 -0.0918884 6.32793 0.275664L0.278385 6.26512C-0.0927781 6.63268 -0.0928116 7.22893 0.278385 7.59647C0.649581 7.96401 1.25177 7.96397 1.62299 7.59647L6.04945 3.21364V15.0588Z"
                  fill="#FFCC00"
                />
              </svg>
            </span>
            <h5 className="text-white font-inter text-lg sm:text-[24px] font-normal leading-6 sm:leading-8">
              Withdraw
            </h5>
          </div>

          <div className="flex flex-col gap-2 w-full">
            <label className="text-[#BABABA] font-inter text-[12px] leading-[12px] font-normal">Amount (SOL)</label>
            <input
              type="text"
              placeholder="Enter amount"
              className="w-full rounded-[8px] bg-white/10 px-[16px] py-[12px] text-white text-[12px] leading-[12px] font-medium font-inter outline-none placeholder:text-white placeholder:text-[12px] placeholder:leading-[12px] placeholder:font-medium"
            />

            <label className="text-[#BABABA] mt-[16px] font-inter text-[12px] leading-[12px] font-normal">
              Recipient
            </label>

            <div className="flex flex-col gap-4 w-full">
              <input
                type="text"
                placeholder="Solana wallet address"
                className="w-full rounded-[8px] bg-white/10 px-[16px] py-[12px] text-white text-[12px] leading-[12px] font-medium font-inter outline-none placeholder:text-white placeholder:text-[12px] placeholder:leading-[12px] placeholder:font-medium"
              />

              <button className="w-full mt-[16px] rounded-[8px] border border-white/20 bg-transparent px-[16px] py-[12px] flex items-center justify-center gap-[8px] text-white font-inter text-[12px] leading-[12px] font-semibold transition hover:opacity-90 active:scale-[0.98]">
                Make deposit
              </button>
            </div>
            <p className="text-white mt-[32px] text-[14px] font-inter">Fee: 1% – Supports auto-buyback</p>
          </div>
        </div>
      </div>
    </div>
  )
}
