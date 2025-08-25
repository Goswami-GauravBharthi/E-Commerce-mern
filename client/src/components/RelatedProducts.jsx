import React, { useEffect, useState } from "react";
import { useShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItems from "./ProductItems";

function RelatedProducts({ category, subCategory }) {
  const { products } = useShopContext();
  const [related, setRelated] = useState();

  useEffect(() => {
    if (products.length > 0) {
      let pCopy = products.slice();

      pCopy = pCopy.filter((item) => category === item.category);

      pCopy = pCopy.filter((item) => subCategory === item.subCategory);
      setRelated(pCopy.slice(0, 5));
    }
  }, [products]);


  return (
    <div className="my-24">
      <div className="text-center text-3xl py-2">
        <Title text1={"REALTED"} text2={"PRODUCTS"} />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 ">
        {related?.map((item, index) => (
          <ProductItems
          
            key={index}
            image={item.image}
            name={item.name}
            id={item._id}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
}

export default RelatedProducts;
