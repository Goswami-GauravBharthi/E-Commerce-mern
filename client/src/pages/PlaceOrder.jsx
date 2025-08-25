import React, { useState } from "react";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets/frontend_assets/assets";
import { useShopContext } from "../context/ShopContext";
import api from "../api/api";
import { toast } from "react-toastify";

function PlaceOrder() {
  const {
    navigate,
    token,
    cartItems,
    setCartItems,
    getCartAmount,
    delivery_fee,
    products,
  } = useShopContext();
  const [method, setMethod] = useState("cod");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const dataForm = Object.fromEntries(formData.entries());
    //  console.log(data);

    try {
      let orderItems = [];

      for (const productId in cartItems) {
        const sizeMap = cartItems[productId]; // e.g., { S: 2, M: 0 }

        for (const size in sizeMap) {
          const quantity = sizeMap[size];

          if (quantity > 0) {
            const product = products.find((p) => p._id === productId);

            if (product) {
              const itemInfo = structuredClone(product);
              itemInfo.size = size;
              itemInfo.quantity = quantity;
              orderItems.push(itemInfo);
            } else {
              console.warn(`Product not found for ID: ${productId}`);
            }
          }
        }
      }

      //   console.log("✅ Final orderItems:", orderItems);

      let orderData = {
        address: dataForm,
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
      };

      switch (method) {
        //api call for COD
        case "cod":
          const { data } = await api.post("/api/order/place", orderData, {
            headers: { token },
          });

          if (data.success) {
            toast.success(data.message);
            setCartItems({});
            navigate("/orders");
          } else {
            toast.error(data.message);
          }

          break;
        case "stripe":
          const responseStrip = await api.post("/api/order/strip", orderData, {
            headers: { token },
          });

          if (responseStrip.data.success) {
            const { session_url } = responseStrip.data;
            window.location.replace(session_url);
          } else {
            toast.error(responseStrip.data.message);
          }

          break;
        default:
          break;
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2  gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t"
    >
      {/*============================== left side================== */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3 ">
          <Title text1={"DELIVERY"} text2={"INFORMATION"} />
        </div>

        <div className="flex gap-3">
          <input
            type="text"
            name="fistName"
            required
            placeholder="First name"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0 "
          />
          <input
            type="text"
            required
            name="lastName"
            placeholder="Last name"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0 "
          />
        </div>
        <input
          type="email"
          required
          name="email"
          placeholder="Email"
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0 "
        />
        <input
          type="text"
          required
          name="street"
          placeholder="Street"
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0 "
        />

        <div className="flex gap-3">
          <input
            type="text"
            required
            name="city"
            placeholder="City"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0 "
          />
          <input
            type="text"
            required
            name="state"
            placeholder="State"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0 "
          />
        </div>

        <div className="flex gap-3">
          <input
            type="number"
            name="pincode"
            required
            placeholder="PinCode"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0 "
          />
          <input
            type="text"
            name="country"
            required
            placeholder="Country"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0 "
          />
        </div>
        <input
          type="number"
          required
          name="phone"
          placeholder="Phone "
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-0 "
        />
      </div>

      {/*============================== Right side================== */}
      <div className="mt-8">
        <div className="mt-8 min-w-80 pr-2">
          <CartTotal />
        </div>
        <div className="mt-12">
          <Title text1={"PAYMENT"} text2={"METHOD"} />
          {/*============================== paymetn method selection ================== */}
          <div className="flex gap-3 flex-col lg:flex-row ">
            <div
              onClick={() => setMethod("stripe")}
              className="flex items-center border gap cursor-pointer p-2 px-3 "
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  method === "stripe" ? "bg-green-400" : ""
                } `}
              ></p>
              <img src={assets.stripe_logo} className="h-5 mx-4" alt="" />
            </div>
            {/* <div
              onClick={() => setMethod("razorpay")}
              className="flex items-center border gap cursor-pointer p-2 px-3 "
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  method === "razorpay" ? "bg-green-400" : ""
                } `}
              ></p>
              <img src={assets.razorpay_logo} className="h-5 mx-4" alt="" />
            </div> */}
            <div
              onClick={() => setMethod("cod")}
              className="flex items-center border gap cursor-pointer p-2 px-3 "
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  method === "cod" ? "bg-green-400" : ""
                } `}
              ></p>
              <p className="text-gray-300 text-sm  mx-4">CASH ON DELIVERY</p>
            </div>
          </div>

          {/*============================== Order-button ================== */}
          <div className="w-full text-end mt-8 ">
            <button
              type="submit"
              className="bg-white text-black px-16 py-3 cursor-pointer text-sm"
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

export default PlaceOrder;
