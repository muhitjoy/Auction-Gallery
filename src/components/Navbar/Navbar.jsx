import React from "react";

const Navbar = () => {
  return (
    <div className="p-4 bg-[#FFFFFF] flex justify-between">
      <div>
        <h1 className="text-3xl  text-[#003EA4]">
          Auction<span className="text-[#FFD337] font-bold">Gallery</span>
        </h1>
      </div>
      <div className="flex items-center text-[17px] gap-16">
        <p>Home</p>
        <p>Auctions</p>
        <p>Categories</p>
        <p>How to works</p>
      </div>

      <div className="space-x-5">
        <button className="btn btn-ghost btn-circle">
          <div className="indicator">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />{" "}
            </svg>
            <span className="badge badge-xs badge-primary indicator-item"></span>
          </div>
        </button>

        <div className="avatar r">
          <div className="w-10 rounded-full">
            <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
