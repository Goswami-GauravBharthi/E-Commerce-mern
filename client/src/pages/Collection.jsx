import React, { useEffect, useState } from "react";
import { useShopContext } from "../context/ShopContext";
import { FaAngleRight } from "react-icons/fa6";
import Title from "../components/Title";
import ProductItems from "../components/ProductItems";

function Collection() {
  const { products ,search,showSearch} = useShopContext();
  const [showFilter, setShowFilter] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [filterProducts, setFilterProducts] = useState([]);
  const [selected, setSelected] = useState("Relevant");
  const [category, setCatrgory] = useState([]);
  const [subcategory, setSubcategory] = useState([]);

  const options = ["Relevant", "High to Low", "Low to High"];

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCatrgory((prev) => prev.filter((item) => item != e.target.value));
    } else {
      setCatrgory((prev) => [...prev, e.target.value]);
    }
  };

  const toggleSubCategory = (e) => {
    if (subcategory.includes(e.target.value)) {
      setSubcategory((prev) => prev.filter((item) => item != e.target.value));
    } else {
      setSubcategory((prev) => [...prev, e.target.value]);
    }
  };


  const sortProduct=()=>{
    let fpCopy=filterProducts.slice();
    switch (selected) {
      case "Low to High":
        setFilterProducts(fpCopy.sort((a, b) => a.price - b.price));
        break;

      case "High to Low":
        setFilterProducts(fpCopy.sort((a, b) => b.price - a.price));
        break;
      case "Relevant":
        (() => {
                let productCopy = products.slice();

                if (showSearch && search) {
                    productCopy = productCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
                }

                if (category.length > 0) {
                    productCopy = productCopy.filter((item) => category.includes(item.category)
                    );
                }

                if (subcategory.length > 0) {
                    productCopy = productCopy.filter((item) => subcategory.includes(item.subCategory)
                    );
                }
                setFilterProducts(productCopy);
            })();
        break;
    }
  }

  useEffect(() => {
    sortProduct();
  }, [selected]);

  useEffect(() => {
    (() => {
          let productCopy = products.slice();

          if (showSearch && search) {
              productCopy = productCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
          }

          if (category.length > 0) {
              productCopy = productCopy.filter((item) => category.includes(item.category)
              );
          }

          if (subcategory.length > 0) {
              productCopy = productCopy.filter((item) => subcategory.includes(item.subCategory)
              );
          }
          setFilterProducts(productCopy);
      })();
  }, [category, subcategory,search,showSearch,products]);

  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t ">
      {/* FIlter Option */}
      <div className="min-w-60">
        <p className="my-2 text-xl flex items-center justify-start cursor-pointer gap-2 ">
          FILTERS{" "}
          <FaAngleRight
            onClick={() => setShowFilter(!showFilter)}
            className={`sm:hidden transition-all ${
              showFilter ? "rotate-90" : ""
            }`}
          />
        </p>

        {/* Category Filter */}
        <div
          className={`border border-gray-700 pl-5 py-3  my-6 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium">CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-400">
            <p className="flex gap-2 ">
              <input
                type="checkbox"
                className="w-3 "
                value={"Men"}
                onChange={toggleCategory}
              />
              Men
            </p>
            <p className="flex gap-2 ">
              <input
                type="checkbox"
                className="w-3 "
                value={"Women"}
                onChange={toggleCategory}
              />
              Women
            </p>
            <p className="flex gap-2 ">
              <input
                type="checkbox"
                className="w-3 "
                value={"Kids"}
                onChange={toggleCategory}
              />
              kids
            </p>
          </div>
        </div>
        {/* Subcategory */}
        <div
          className={`border border-gray-700 pl-5 py-3  my-6 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium">TYPE</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-400">
            <p className="flex gap-2 ">
              <input
                type="checkbox"
                className="w-3 "
                value={"Topwear"}
                onChange={toggleSubCategory}
              />
              Topwear
            </p>
            <p className="flex gap-2 ">
              <input
                type="checkbox"
                className="w-3 "
                value={"Bottomwear"}
                onChange={toggleSubCategory}
              />
              Bottomwear
            </p>
            <p className="flex gap-2 ">
              <input
                type="checkbox"
                className="w-3 "
                value={"Winterwear"}
                onChange={toggleSubCategory}
              />
              Winterwear
            </p>
          </div>
        </div>
      </div>

      {/* Collection part */}

      <div className="flex-1">
        {/* title and short part */}
        <div className="flex justify-between text-base sm:text-2xl mb-4 ">
          <Title text1={"ALL"} text2={"COLLECTOINS"} />

          {/* product short */}
          <div className=" inline-block text-left">
            {/* Button */}
            <div
              onClick={() => setIsOpen(!isOpen)}
              className="border border-gray-400 text-sm  sm:text-lg text-gray-300 px-3 py-1  shadow-lg cursor-pointer 
                   flex items-center justify-between w-30 sm:w-40
                   hover:shadow-xl transition-all duration-300"
            >
              <span>{selected}</span>
              <svg
                className={`w-5 h-5 text-gray-600 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : "rotate-0"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>

            {/* Dropdown Menu */}
            {isOpen && (
              <div
                className="absolute bg-black/90 mt-2 w-30 sm:w-40 border  rounded-lg shadow-lg overflow-hidden z-10
                     animate-fadeIn scale-95 origin-top text-sm sm:text-lg"
              >
                {options.map((option) => (
                  <div
                    key={option}
                    onClick={() => {
                      setSelected(option);
                      setIsOpen(false);
                    }}
                    className="px-4 py-1 text-gray-300 hover:bg-green-400/50 hover:text-white transition-colors duration-200 cursor-pointer"
                  >
                    {option}
                  </div>
                ))}
              </div>
            )}

            {/* Animation Styles */}
            <style jsx>{`
              @keyframes fadeIn {
                0% {
                  opacity: 0;
                  transform: scale(0.95);
                }
                100% {
                  opacity: 1;
                  transform: scale(1);
                }
              }
              .animate-fadeIn {
                animation: fadeIn 0.2s ease-out;
              }
            `}</style>
          </div>
        </div>

        {/* map product */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {filterProducts?.map((item, index) => (
            <ProductItems
              key={index}
              name={item.name}
              id={item._id}
              image={item.image}
              price={item.price}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Collection;
