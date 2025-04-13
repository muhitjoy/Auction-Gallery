import React from 'react';

const Footer = () => {
    return (
        <div>
         <footer className=" text-center space-y-3 footer-horizontal footer-center bg-[#FFFFFF]  p-12">
              <div>
              <h1 className='text-3xl text-[#003EA4]'>Auction<span className='text-[#FFD337] font-bold'>Gallery</span></h1>
              </div>
             <div>
             <p className='text-[14px] font-semibold'>Bid. Win. Own.</p>
             </div>
             <div className='flex justify-center gap-x-8 text-[15px] font-semibold'>
              <p>Home</p>
              <p>Auctions</p>
              <p>Categories</p>
              <p>How to works</p>
             </div>
            <h6 className='text-[13px] pt-2'>Copyright © 2025 -AuctionHub. All rights reserved.</h6>
  
          </footer>
        </div>
    );
};

export default Footer;