import axios from "axios";
import React, { useEffect, useState } from "react";
import Loading from "../component/Loading";
import Product from "../component/Product";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    const API_URL = "https://fakestoreapi.com/products";
    setLoading(true);

    try {
      const result = await axios.get(API_URL);
      console.log("result is:", result);
      setPosts(result.data);
    } catch (error) {
      console.log("This is error:", error);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center px-4 sm:px-6 md:px-10 py-8">
      {/* Heading */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-green-400 text-center">
        🛍️ Explore Our Store
      </h1>

      {/* Loading or Products */}
      {loading ? (
        <Loading />
      ) : posts.length > 0 ? (
        <div
          className="
            flex 
            flex-wrap 
            justify-center 
            gap-6 sm:gap-8 
            w-full 
            max-w-6xl
          "
        >
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex justify-center w-full sm:w-[45%] md:w-[30%] lg:w-[22%]"
            >
              <Product post={post} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center mt-20">
          <p className="text-lg sm:text-2xl font-semibold text-red-400">
            No Products Found 😢
          </p>
          <button
            onClick={fetchData}
            className="mt-6 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-md font-bold text-sm sm:text-base"
          >
            Retry
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;
