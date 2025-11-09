import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import CartItem from "../component/CartItem";

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    setTotalAmount(cart.reduce((acc, curr) => acc + curr.price, 0));
  }, [cart]);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 flex flex-col items-center">
      {cart.length > 0 ? (
        <div className="flex flex-col md:flex-row gap-10 w-full max-w-6xl">
          
          <div className="flex flex-col gap-6 flex-1">
            <h2 className="text-2xl font-bold text-green-400 mb-4">
              Your Cart Items
            </h2>
            {cart.map((item, index) => (
              <CartItem key={item.id} item={item} itemIndex={index} />
            ))}
          </div>

          
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg w-full md:w-1/3 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-4 text-green-400">
                Cart Summary
              </h2>
              <p className="text-lg mb-2">Total Items: {cart.length}</p>
              <p className="text-xl font-semibold">
                <span className="text-green-400">Total Amount: ${totalAmount}</span>
              </p>
            </div>

            <button className="mt-6 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300">
              Check Out Now
            </button>
          </div>
        </div>
      ) : (
        // Empty Cart UI
        <div className="w-full h-screen flex flex-col gap-6 justify-center items-center">
          <p className="text-3xl font-bold text-green-400">
             Your Cart is Empty
          </p>
          <NavLink to="/">
            <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-md font-bold text-lg transition-all duration-300">
              Shop Now
            </button>
          </NavLink>
        </div>
      )}
    </div>
  );
};

export default Cart;
