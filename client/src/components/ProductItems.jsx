import React from "react";
import { useShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

function ProductItems({ id, image, name, price }) {
  const { currency } = useShopContext();

  return (
    <Link to={`/product/${id}`} className="text-zinc-400  rounded-md overflow-hidden cursor-pointer">
      <div className="overflow-hidden">
        <img src={image[0]} className="hover:scale-110 transition ease-in-out" alt="" />
      </div>
      <p className="pt-3 pb-1 text-sm ">{name}</p>
      <p className="text-sm font-medium ">{currency}{price}</p>
    </Link>
  );
}

export default ProductItems;
