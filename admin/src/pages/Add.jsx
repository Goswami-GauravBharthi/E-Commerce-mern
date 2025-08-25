import React, { useState } from "react";
import { assets } from "../assets/admin_assets/assets";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

function Add({ token }) {
  axios.defaults.withCredentials = true;
  const sizes = ["S", "M", "L", "XL", "XXL"];

  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubcategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);

  const [size, setSize] = useState([]);

  const [loading,setLoading]=useState(false);

  const toggleSize = (item) => {
    setSize((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]
    );
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    try {

    setLoading(true)
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("price", price);
      formData.append("subCategory", subCategory);
      formData.append("bestseller", bestseller);
      formData.append("sizes", JSON.stringify(size));

      image1 && formData.append("image1", image1);
      image2 && formData.append("image2", image2);
      image3 && formData.append("image3", image3);
      image4 && formData.append("image4", image4);

      const { data } = await axios.post(
        backendUrl + "/api/product/add",
        formData,
        { headers: { token } }
      );

      setLoading(false);
      if (data.success) {
        toast.success(data.message);
        setName("");
        setDescription("");
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        setPrice("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log("Add.jsx", error);
      toast.error(error.message);
    }
  };
  return (
    <form
      onSubmit={handleFormSubmit}
      className="flex flex-col w-full items-start gap-3 text-pink-100"
    >
      <div>
        <p className="mb-2 text-pink-100">Upload Image</p>

        <div className="flex gap-2">
          <label htmlFor="image1">
            <img
              className="w-20"
              src={!image1 ? assets.upload_area : URL.createObjectURL(image1)}
              alt=""
            />
            <input
              onChange={(e) => setImage1(e.target.files[0])}
              type="file"
              id="image1"
              hidden
            />
          </label>
          <label htmlFor="image2">
            <img
              className="w-20"
              src={!image2 ? assets.upload_area : URL.createObjectURL(image2)}
              alt=""
            />
            <input
              onChange={(e) => setImage2(e.target.files[0])}
              type="file"
              id="image2"
              hidden
            />
          </label>
          <label htmlFor="image3">
            <img
              className="w-20"
              src={!image3 ? assets.upload_area : URL.createObjectURL(image3)}
              alt=""
            />
            <input
              onChange={(e) => setImage3(e.target.files[0])}
              type="file"
              id="image3"
              hidden
            />
          </label>
          <label htmlFor="image4">
            <img
              className="w-20"
              src={!image4 ? assets.upload_area : URL.createObjectURL(image4)}
              alt=""
            />
            <input
              onChange={(e) => setImage4(e.target.files[0])}
              type="file"
              id="image4"
              hidden
            />
          </label>
        </div>
      </div>

      <div className="w-full">
        <p className="mb-2">Product name</p>
        <input
          type="text"
          onChange={(e) => setName(e.target.value)}
          value={name}
          placeholder="Type here"
          required
          className="w-full max-w-[500px] px-3 py-2"
        />
      </div>

      <div className="w-full">
        <p className="mb-2">Product Description</p>
        <textarea
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          placeholder="Write here"
          required
          className="w-full max-w-[500px] px-3 py-2"
        />
      </div>

      {/* select box */}
      <div className="flex flex-col sm:flex-row gap-2 w-full sm:gap-8">
        <div>
          <div>
            <p className="mb-2">Product Category</p>
            <select
              onChange={(e) => setCategory(e.target.value)}
              value={category}
            >
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>
        </div>
        <div>
          <div>
            <p className="mb-2">Sub category</p>
            <select
              onChange={(e) => setSubcategory(e.target.value)}
              value={subCategory}
            >
              <option value="Topwear">Topwear</option>
              <option value="Bottomwear">Bottomwear</option>
              <option value="Winterwear">Winterwear</option>
            </select>
          </div>
        </div>

        <div>
          <div>
            <p className="mb-2">Product Price</p>
            <input
              type="number"
              placeholder="25"
              className="w-20 text-center "
              onChange={(e) => setPrice(e.target.value)}
              value={price}
            />
          </div>
        </div>
      </div>

      <h3 className=" mb-2">Product Sizes</h3>
      <div className="flex flex-wrap gap-2 mb-4 cursor-pointer">
        {sizes.map((item) => (
          <div
            key={item}
            onClick={() => toggleSize(item)}
            className={`px-4 py-2 border rounded ${
              size.includes(item)
                ? "bg-pink-400 text-white"
                : "bg-white text-black"
            }`}
          >
            {item}
          </div>
        ))}
      </div>

      <label className="flex items-center mb-6">
        <input
          type="checkbox"
          checked={bestseller}
          onChange={() => setBestseller(!bestseller)}
          className="mr-2"
        />
        <span className="text-sm cursor-pointer">Add to bestseller</span>
      </label>

      <button className="bg-pink-200 rounded-sm text-black cursor-pointer w-28 py-2 px-6 flex items-center justify-center">
        {loading ? (
          <span className="h-5 w-5 border-2 border-t-transparent border-black rounded-full animate-spin"></span>
        ) : (
          "ADD"
        )}
      </button>

      {/* <button className="bg-pink-200 rounded-sm text-black cursor-pointer w-28  py-2 px-6">
        {loading?<span className="h-2 w-2 rounded-full border-white animate-spin"></span>:"AD"}
      </button> */}
    </form>
  );
}

export default Add;
