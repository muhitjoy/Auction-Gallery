import React from "react";
import { RxCross2 } from "react-icons/rx";

const Cart = ({ marked, handleRemoveCart }) => {
 
  return (
    <div className="">
      <div className="border-b-1 flex justify-between items-center  gap-x-1 p-2">
        <div>
        <img
          className="w-17 h-17 p-1 m-1 rounded-3xl"
          src={marked.image}
          alt=""
        />
        </div>
        <div className="space-y-1">
          <h1 className="whitespace-nowrap text-[14px] font-bold">{marked.title}</h1>
          <div className="flex gap-3">
            <p className="p-1 text-[14px] bg-amber-200 rounded-xl">
              ${marked.currentBidPrice}{" "}
            </p>
            <p className="p-1 text-[14px] bg-amber-200 rounded-xl">
              Bids: {marked.bidsCount}
            </p>
          </div>
        </div>
        <button onClick={()=>handleRemoveCart(marked.id, marked.currentBidPrice, marked.title)} className="mx-auto text-black bg-gray-100 rounded-full  items-center">
          <RxCross2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default Cart;
