import React, { useEffect } from "react";
import { useShopContext } from "../context/ShopContext";
import { useSearchParams } from "react-router-dom";
import api from "../api/api";
import { toast } from "react-toastify";

function Verify() {
  const { navigate, token, setCartItems } = useShopContext();
  const [searchParams, setSearchParams] = useSearchParams();

  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");

  const verifyPayments = async () => {
    try {
      if (!token) {
        return null;
      }

      const { data } = await api.post(
        "/api/order/verifyStrip",
        { success, orderId },
        { headers: { token } }
      );

      if (data.success) {
        setCartItems({});
        navigate("/orders");
      } else {
        navigate("/cart");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    verifyPayments();
  }, [token]);
  return <div></div>;
}

export default Verify;
