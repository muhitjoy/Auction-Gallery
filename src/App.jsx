import { useState } from "react";
import "./App.css";
import Banner from "./components/Banner/Banner";
import Blogs from "./components/Blogs/Blogs";
import Navbar from "./components/Navbar/Navbar";
import Cart from "./components/Cart/Cart";
import { ToastContainer, toast } from "react-toastify";
import { FaRegHeart } from "react-icons/fa";
import Footer from "./components/Footer/Footer";

function App() {
  const [cart, setCart] = useState([]);
  const [bidsPrice, setBidsPrice] = useState(0);
  const [disableId, setDisableId] = useState([]);


  const handleDisabled = (id) => {
    setDisableId((prevState) => [...prevState, id]);
  };

  const handleAddToCart = (item) => {
    console.log(item);

    setCart((prevCart) =>
      prevCart.find((i) => i.id === item.id) ? prevCart : [...prevCart, item]
    );
  };

  const handleTotalBids = (price) => {
    const totalBidsPrice = bidsPrice + price;
    setBidsPrice(totalBidsPrice);
  };

  const handleNewTodo = (itemTitle) => {
    toast.success(`"${itemTitle}" added to favorite items 🦄`);
  };

  const handleRemoveCart = (itemId, itemPrice, cartTitle) => {
    const updatedCart = cart.filter((card) => card.id !== itemId)
    setCart(updatedCart);

    setBidsPrice((previousPrice) => previousPrice - itemPrice)
    toast.error(`"${cartTitle}" remove to favourite items `);
  }

  return (
    <>

      <Navbar />
      <Banner />
      <ToastContainer />

     {/* active auction start */}
      <section className="bg-[#0E295440] pt-15 px-20 p-16">
        <h1 className="text-[#0E2954] text-3xl font-semibold">Active Auctions</h1>
        <p className="text-black font-semibold">Discover and bid on extraordinary items</p>
        <div className="main-container pt-4 flex gap-10 ">
          {/* left-container */}
          <div className="left-container w-[70%]">
            <Blogs
              handleAddToCart={handleAddToCart}
              handleTotalBids={handleTotalBids}
              handleNewTodo={handleNewTodo}
              handleDisabled={handleDisabled}
              disableId={disableId}
            />
          </div>

          {/* right-container */}
          <div className="right-container w-[30%] items-center">
           <div className="bg-white rounded-xl">
           <h1 className="text-center flex justify-center gap-x-3 border-b p-4 text-xl text-blue-500 font-semibold">
           <FaRegHeart size={25} />
              Favourite Items 
            </h1>
            {cart.length > 0 ? (
              cart.map((item) => (
                <Cart
                  key={item.id}
                  marked={item}
                  handleTotalBids={handleTotalBids}
                  handleRemoveCart={handleRemoveCart}
                />
              ))
            ) : (
              <div className="text-center p-5 border-b-1">
                <div className="flex space-x-3 py-1 justify-center items-center ">
                  
                  <h1 className=" text-gray-500 text-[22px] font-semibold">No favourite yet</h1>
                </div>
                <h2 className="text-[14px]">
                  Click the heart icon on any item to add it to your favourite.
                </h2>
              </div>
            )}

            <div className="flex justify-between p-3 text-black text-xl">
              <h1 className="font-semibold ">Total Bids Amount:</h1>
              <h2>${bidsPrice.toFixed(2)} </h2>
            </div>
           </div>
          </div>
        </div>
      </section>
      <Footer></Footer>
    </>
  );
}

export default App;
