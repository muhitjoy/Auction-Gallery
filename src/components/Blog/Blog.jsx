import React from "react";
import { FaRegHeart } from "react-icons/fa";

const Blog = ({
  blogs,
  handleAddToCart,
  handleTotalBids,
  handleNewTodo,
  handleDisabled,
  disableId,
}) => {
  const blogItems = Array.isArray(blogs) ? blogs : [];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg overflow-hidden">
        <thead>
          <tr>
            <th className="py-3 px-4 text-left">Item</th>
            <th className="whitespace-nowrap py-3 px-4 text-left">Current Bid</th>
            <th className="py-3 px-4 text-left">Time Left</th>
            <th className="whitespace-nowrap py-3 px-4 text-left">Bid Now</th>
          </tr>
        </thead>
        <tbody className="text-gray-700">
          {blogItems.map((item) => {
            const isDisabled = Array.isArray(disableId) && disableId.includes(item.id);

            return (
              <tr key={item.id} className="hover:bg-gray-100 transition-colors">
                <td className="py-4 px-4 border-b border-gray-200">
                  <div className="flex items-center">
                    <img
                      className="w-16 h-16 rounded-md object-cover mr-4"
                      src={item.image}
                      alt="Auction item"
                    />
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-gray-500 text-sm">
                        {item.description || "No description"}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="py-4 px-4 border-b border-gray-200 font-medium">
                  {`$${item.currentBidPrice?.toFixed(2)}`}
                </td>

                <td className="whitespace-nowrap py-4 px-4 border-b border-gray-200">
                  {item.timeLeft}
                </td>

                <td className="py-4 px-4 border-b border-gray-200">
                  <button
                    onClick={() => {
                      if (!isDisabled) {
                        handleAddToCart(item);
                        handleTotalBids(item.currentBidPrice, item.id);
                        handleNewTodo(item.title);
                        handleDisabled(item.id);
                      }
                    }}
                    disabled={isDisabled}
                    className={`p-1 rounded-full flex items-center justify-center transition
                      ${isDisabled
                        ? "bg-red-500 cursor-not-allowed"
                        : "bg-gray-100 hover:bg-red-100"
                      }`}
                  >
                    <FaRegHeart
                      className={`text-xl transition
                        ${isDisabled
                          ? "text-gray-300"
                          : "text-green-500 hover:text-red-600"
                        }`}
                    />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Blog;
