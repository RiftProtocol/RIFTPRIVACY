import React from "react";

const DepositCard = ({ amount }) => (
  <div className="flex items-center justify-between py-4 border-b border-white/10 last:border-b-0">
    <div>
      <h4 className="text-[24px] font-inter font-normal text-white">{amount} SOL</h4>
      <p className="text-[16px] font-inter font-normal text-white">0 deposits</p>
    </div>

    <span className="px-3 py-1 text-xs font-medium text-white bg-white/10 rounded-full">
      Low
    </span>
  </div>
);

const AnonymitySection = () => {
  return (
    <div className="space-y-6">
      {/* Anonymity Sets */}
      <div className="">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-yellow-400 text-xl"><svg width="28" height="24" viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M27.1991 11.6708L25.143 11.3719C25.1346 11.3462 25.1384 11.3206 25.1281 11.2959L21.1943 1.69648C20.9059 0.993176 20.3385 0.437937 19.6366 0.172182C18.9339 -0.0935733 18.148 -0.0499134 17.4779 0.290823L14.3794 1.86637C14.1423 1.98691 13.8595 1.98691 13.6225 1.86637L10.524 0.290823C9.85291 -0.0489643 9.06615 -0.0926241 8.36524 0.172182C7.66434 0.436988 7.09597 0.993176 6.80758 1.69648L2.87282 11.2959C2.86255 11.3206 2.86628 11.3472 2.85788 11.3719L0.801839 11.6708C0.291328 11.7449 -0.0633237 12.2251 0.00947317 12.7443C0.08227 13.2635 0.554516 13.6204 1.06596 13.5501L10.6798 12.154C12.8833 11.8341 15.1167 11.8341 17.3202 12.154L26.934 13.5501C26.9788 13.5568 27.0236 13.5596 27.0675 13.5596C27.5248 13.5596 27.9243 13.2179 27.9905 12.7443C28.0633 12.2261 27.7087 11.7449 27.1991 11.6708ZM10.4157 10.2747L4.99046 11.0625L8.5295 2.42636C8.62097 2.20426 8.79363 2.03437 9.01575 1.95085C9.23694 1.86637 9.47586 1.87966 9.68959 1.98786L12.7881 3.56341C13.5478 3.94876 14.454 3.94876 15.2147 3.56341L18.3132 1.98786C18.526 1.87966 18.7649 1.86637 18.9871 1.95085C19.2082 2.03437 19.3818 2.20426 19.4733 2.42636L23.0123 11.0625L17.5871 10.2747C15.2063 9.9292 12.7947 9.9292 10.4157 10.2747Z" fill="#FFCC00"/>
<path d="M20.5335 14.5087C18.2805 14.5087 16.3953 16.1422 15.9613 18.3052H12.0396C11.6056 16.1422 9.72132 14.5087 7.46742 14.5087C4.89433 14.5087 2.80095 16.6376 2.80095 19.2544C2.80095 21.8711 4.89433 24 7.46742 24C9.72039 24 11.6056 22.3666 12.0396 20.2035H15.9613C16.3953 22.3666 18.2796 24 20.5335 24C23.1066 24 25.2 21.8711 25.2 19.2544C25.2 16.6376 23.1066 14.5087 20.5335 14.5087ZM7.46742 22.1017C5.92375 22.1017 4.66754 20.8242 4.66754 19.2544C4.66754 17.6845 5.92375 16.407 7.46742 16.407C9.01108 16.407 10.2673 17.6845 10.2673 19.2544C10.2673 20.8242 9.01108 22.1017 7.46742 22.1017ZM20.5335 22.1017C18.9898 22.1017 17.7336 20.8242 17.7336 19.2544C17.7336 17.6845 18.9898 16.407 20.5335 16.407C22.0772 16.407 23.3334 17.6845 23.3334 19.2544C23.3334 20.8242 22.0772 22.1017 20.5335 22.1017Z" fill="#FFCC00"/>
</svg>
</span>
          <h2 className="text-[24px] font-inter font-normal text-white">
            Anonymity Sets
          </h2>
        </div>

        {/* Total Deposits */}
        <div className="mb-6">
          <h3 className="text-[48px] font-inter font-normal text-yellow-400">0</h3>
          <p className="text-[24px] font-inter font-normal text-white">Total Deposits</p>
        </div>

        {/* Deposit Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
          <DepositCard amount="1" />
          <DepositCard amount="10" />
          <DepositCard amount="100" />
          <DepositCard amount="0.1" />
        </div>

        {/* Privacy Score Guide */}
        <div className="mt-6 pt-4 border-t border-white/10">
          <h4 className="text-[18px] font-inter font-normal text-white mb-2">
            Privacy Score Guide:
          </h4>

          <div className="flex flex-col md:flex-row md:justify-between gap-2 text-[14px] font-normal text-white">
            <ul className="space-y-1">
              <li>• &lt;10 deposits: Low privacy</li>
              <li>• 0–49 deposits: Medium privacy</li>
            </ul>

            <ul className="space-y-1">
              <li>• 50–199 deposits: Good privacy</li>
              <li>• 200+ deposits: Excellent privacy</li>
            </ul>
          </div>
        </div>
      </div>

   
    </div>
  );
};

export default AnonymitySection;
