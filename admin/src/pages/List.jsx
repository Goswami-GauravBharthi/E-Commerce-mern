import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { backendUrl, currency } from "../App";


function List({token}) {
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/product/list");

      if (data.success) {
        setList(data.products);
        console.log(list)
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log("list.jsx", error);
      toast.error(error.message);
    }
  };

  const removeProduct=async(id)=>{
    try {
        const {data}=await axios.post(backendUrl+"/api/product/remove",{id},{headers:{
            token
        }})

        if(data.success){
            toast.success(data.message)
            fetchList();
        }else{
            toast.error(data.message)
        }
    } catch (error) {
        console.log(error)
        toast.error(error.message);
    }
  }

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <>
      <div className="flex justify-between">
        <p className="mb-4 text-xl font-semibold bg-gradient-to-r from-lime-400 via-emerald-500 to-green-700 bg-clip-text text-transparent">
          🛍️ All Product List
        </p>
        <p>{list.length}</p>
      </div>

      <div className="flex flex-col gap-3">
        {/* Header */}
        <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-3 px-4 bg-gradient-to-r from-gray-500 to-gray-200 rounded-lg shadow-sm text-sm font-medium text-gray-700">
          <span>Image</span>
          <span>Name</span>
          <span>Category</span>
          <span>Price</span>
          <span className="text-center">Action</span>
        </div>

        {/* Product list */}
        {list?.length === 0 && (
          <div className="text-center text-gray-500 py-6">
            <div className="animate-pulse space-y-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-gray-800 rounded-xl p-4 shadow-md">
                  <div className="h-48 bg-gray-700 rounded-md mb-4"></div>
                  <div className="h-4 bg-gray-700 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-700 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {list?.map((product) => (
          <div
            key={product._id}
            className="grid grid-cols-[1fr_2fr] gap-2 sm:gap-0  sm:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-3 px-4 bg-white/30 backdrop-blur-3xl rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 text-sm"
          >
            {/* Image */}
            <div className="w-16 h-16 overflow-hidden rounded-md border border-gray-200">
              <img
                src={product.image[0]}
                alt={product.name}
                className="object-cover w-full h-full"
              />
            </div>

            {/* Name */}
            <div className="font-medium text-gray-800">{product.name}</div>

            {/* Category */}
            <div className="text-gray-900">{product.category}</div>

            {/* Price */}
            <div className="text-green-600 font-semibold">₹{product.price}</div>

            {/* Action */}
            <div className="text-center">
              <button
                onClick={() => removeProduct(product._id)}
                className="px-3 py-1.5 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors duration-200"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default List;
