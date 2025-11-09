import React from "react";
import { MdDelete } from "react-icons/md";
import { useDispatch } from "react-redux";
import { remove } from "../redux/slice/CartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const removeToCart = () => {
    dispatch(remove(item.id));
  };

  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between bg-gray-800 text-white shadow-md rounded-lg p-4 mb-4 hover:shadow-lg transition-all duration-200 w-full">
      {/* Left section: Image */}
      <div className="w-[150px] h-[150px] sm:w-[180px] sm:h-[180px] flex-shrink-0 mb-4 sm:mb-0">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-contain rounded-md bg-white p-2"
        />
      </div>

      {/* Middle section: Details */}
      <div className="flex flex-col flex-1 sm:px-4 text-center sm:text-left">
        <h1 className="font-semibold text-lg sm:text-xl line-clamp-1 text-white">
          {item.title}
        </h1>
        <p className="text-sm sm:text-base text-gray-300 mt-2 line-clamp-4">
          {item.description}
        </p>
      </div>

      {/* Right section: Price + Delete */}
      <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto mt-4 sm:mt-0 gap-2">
        <span className="font-bold text-green-400 text-lg">${item.price}</span>
        <button
          onClick={removeToCart}
          className="text-red-400 hover:text-red-600 transition-colors duration-200"
        >
          <MdDelete size={24} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
