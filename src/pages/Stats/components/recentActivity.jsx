import React from "react";

export const RecentActivity = () => {
  return (
    <div className="">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-yellow-400 text-lg">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 24C5.3828 24 0 18.6168 0 12C0 5.3832 5.3828 0 12 0C18.6172 0 24 5.3832 24 12C24 18.6168 18.6172 24 12 24ZM12 1.6C6.2656 1.6 1.6 6.2652 1.6 12C1.6 17.7348 6.2656 22.4 12 22.4C17.7344 22.4 22.4 17.7348 22.4 12C22.4 6.2652 17.7344 1.6 12 1.6Z"
              fill="#FFCC00"
            />
            <path
              d="M13.8344 17.3656C13.5241 17.0553 13.5241 16.5446 13.8344 16.2343L15.6687 14.4H6.4C5.96112 14.4 5.6 14.0389 5.6 13.6C5.6 13.1611 5.96112 12.8 6.4 12.8H17.6C17.9234 12.8 18.2156 12.995 18.339 13.2938C18.4633 13.593 18.3945 13.9367 18.1656 14.1656L14.9656 17.3656C14.6554 17.6759 14.1446 17.6759 13.8344 17.3656Z"
              fill="#FFCC00"
            />
            <path
              d="M17.6 11.2H6.4C6.07656 11.2 5.7844 11.005 5.66096 10.7062C5.53672 10.407 5.60552 10.0633 5.8344 9.8344L9.0344 6.6344C9.34688 6.32192 9.85312 6.32192 10.1657 6.6344C10.4782 6.94688 10.4782 7.45312 10.1657 7.76568L8.33128 9.6H17.6C18.0422 9.6 18.4 9.95824 18.4 10.4C18.4 10.8418 18.0422 11.2 17.6 11.2Z"
              fill="#FFCC00"
            />
          </svg>
        </span>
        <h2 className="text-[24px] font-normal font-inter text-white">Recent Activity</h2>
      </div>

      <p className="text-[16px] font-normal font-inter py-4 text-white text-center">No transactions yet</p>
    </div>
  );
};
