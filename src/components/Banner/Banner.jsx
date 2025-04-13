import React from "react";
import "./Banner.css";
const Banner = () => {
  return (
    <div className="background-image relative">
      <div className="absolute top-56 left-18 space-y-5">
      <h1 className="text-4xl text-[#FFFFFF] font-bold">
        Bid on Unique Items from <br /> Around the World
      </h1>
      <p className="text-[#FFFFFF]">
        Discover rare collectibles, luxury goods, and vintage <br /> treasures in our
        curated auctions
      </p>
      <button className="bg-[#FFFFFF] p-2 w-38 rounded-full text-[13px] font-bold text-[#010000]">Explore Auctions</button>
      </div>
    </div>
  );
};

export default Banner;
