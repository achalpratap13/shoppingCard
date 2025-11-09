import React, { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/slice/CartSlice";
import { toast } from "react-toastify";

const Product = ({ post }) => {
  const { cart } = useSelector((state) => state);
  const dispatch = useDispatch();
  const toastTriggered = useRef(false); 
  
  const removeFromCart = () => {
    toastTriggered.current = true;
    dispatch(remove(post.id));
    toast.dismiss();
    toast.error("Removed from cart 🗑️", { autoClose: 1000 });
    setTimeout(() => (toastTriggered.current = false), 500);
  };

  const addToCart = () => {
    toastTriggered.current = true;

    if (cart.find((p) => p.id === post.id)) {
      toast.info("Already in cart 🛒", { autoClose: 1000 });
    } else {
      dispatch(add(post));
      toast.dismiss();
      toast.success("Added to cart ✅", { autoClose: 1000 });
    }

    setTimeout(() => (toastTriggered.current = false), 500);
  };

  return (
    <div className="bg-gray-800 text-white rounded-xl shadow-md hover:shadow-green-400/40 hover:scale-105 transition-transform duration-300 w-72 p-5 flex flex-col items-center justify-between">
      <img
        src={post.image}
        alt={post.title}
        className="w-32 h-40 object-contain mb-4"
      />

      <div className="flex flex-col items-center text-center">
        <h2 className="text-lg font-semibold mb-2 line-clamp-1">{post.title}</h2>
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">
          {post.description}
        </p>
      </div>

      <div className="flex items-center justify-between w-full mt-2">
        <span className="text-green-400 font-bold text-lg">${post.price}</span>

        {cart.find((p) => p.id === post.id) ? (
          <button
            onClick={removeFromCart}
            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md font-semibold text-sm"
          >
            Remove
          </button>
        ) : (
          <button
            onClick={addToCart}
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md font-semibold text-sm"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default Product;
