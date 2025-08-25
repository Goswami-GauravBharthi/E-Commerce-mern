import React, { useEffect, useState } from "react";
import { useShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { assets } from "../assets/frontend_assets/assets";
import { toast } from "react-toastify";
import api from "../api/api";

function Orders() {
  const [orderData, setOrderData] = useState();
  const { products, token, currency } = useShopContext();

  const loadOrderData = async () => {
    try {
      if (!token) {
        return null;
      }
      const { data } = await api.post(
        "/api/order/userOrders",
        {},
        { headers: { token } }
      );

     if(data.success){
        let allOrderItem=[];

        data.orders.map(order=>{
            order.items.map((item)=>{
                item['status']=order.status;
                item['payment']=order.payment;
                item['paymentMethod']=order.paymentMethod;
                item['date']=order.date;
                allOrderItem.push(item)
            })
        })

      setOrderData(allOrderItem.reverse())
      console.log(orderData);
     }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    loadOrderData();
  }, [token]);

  return (
    <div className="border-t pt-16 min-h-[300px] ">
      <div className="text-2xl">
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>

      <div>
        {orderData?.length===0&&<p className="text-white">No Order</p>}
        {orderData?.map((item, index) => (
          <div
            key={index}
            className="py-4 border-t border-b text-gray-400 flex flex-col md:flex-row md:items-center md:justify-between gap-4  "
          >
            <div className="flex items-start gap-6 text-sm ">
              <img src={item.image[0]} className="w-16 sm:w-20" alt="" />
              <div>
                <p className="sm:text-base font-medium ">{item.name}</p>
                <div className="flex items-center gap-3 mt-1 text-base text-gray-400 ">
                  <p className="text-lg ">
                    {currency}
                    {item.price}
                  </p>
                  <p>Quantity : {item.quantity}</p>
                  <p>Size : {item.size}</p>
                </div>
                <p className="mt-1 ">
                  Date :{" "}
                  <span className="text-green-100">
                    {new Date(item.date).toLocaleDateString()}
                  </span>
                </p>
                <p>
                  Payment :{" "}
                  <span className="text-green-100">{item.paymentMethod}</span>
                  {}
                </p>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-between">
              <div className="flex items-center gap-2">
                <p className="min-w-2 h-2 rounded-full bg-green-500"></p>
                <p className="text-sm md:text-base">{item.status}</p>
              </div>
              <button
                onClick={loadOrderData}
                className="border px-4 py-2 text-sm font-medium rounded-sm"
              >
                Track Order
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;
