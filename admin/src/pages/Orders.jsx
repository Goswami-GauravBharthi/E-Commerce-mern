import React, { useState } from "react";
import { assets } from "../assets/admin_assets/assets";
import { useEffect } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    if (!token) {
      return null;
    }
    try {
      const { data } = await axios.post(
        backendUrl + "/api/order/list",
        {},
        { headers: { token } }
      );

      if (data.success) {
        setOrders(data.orders.reverse());
        console.log(data.orders);
        // console.log(orders)
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const statusHandler = async (e, orderId) => {

   
    try {
      const { data } = await axios.post(
        backendUrl + "/api/order/status",
        { orderId, status: e.target.value },
        { headers: { token } }
      );

      if (data.success) {
        await fetchAllOrders();
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };


  useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className="px-4 py-6">
      <h3 className="text-2xl font-bold text-white mb-6">🧾 Orders</h3>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {orders?.length==0&&<p>No Order Avaible</p>}
        {orders.map((order, index) => (
          <div
            key={index}
            className="bg-white/10 border border-gray-700 rounded-xl shadow-lg p-5 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <img src={assets.parcel_icon} alt="" className="w-10 h-10" />
              <div className="text-sm text-gray-300">
                <p className="font-semibold">
                  {order.address.fistName} {order.address.lastName}
                </p>
                <p>{order.address.phone}</p>
              </div>
            </div>

            {/* Items */}
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-400 mb-2">
                Products
              </h4>
              <div className="space-y-1 text-sm text-white">
                {order.items.map((item, i) => (
                  <p key={i}>
                    {item.name} × {item.quantity}{" "}
                    <span className="text-gray-400">({item.size})</span>
                  </p>
                ))}
              </div>
            </div>

            {/* Address */}
            <div className="mb-4 text-sm text-gray-400">
              <p>{order.address.street}</p>
              <p>
                {order.address.city}, {order.address.state},{" "}
                {order.address.country} — {order.address.pincode}
              </p>
            </div>

            {/* Order Info */}
            <div className="mb-4 text-sm space-y-1 text-gray-300">
              <p>
                <span className="font-semibold">Items:</span>{" "}
                {order.items.length}
              </p>
              <p>
                <span className="font-semibold">Method:</span>{" "}
                {order.paymentMethod}
              </p>
              <p>
                <span className="font-semibold">Payment:</span>{" "}
                <span
                  className={
                    order.payment ? "text-green-400" : "text-yellow-400"
                  }
                >
                  {order.payment ? "Done" : "Pending"}
                </span>
              </p>
              <p>
                <span className="font-semibold">Date:</span>{" "}
                {new Date(order.date).toLocaleDateString()}
              </p>
              <p>
                <span className="font-semibold">Total:</span>{" "}
                <span className="text-green-400">
                  {currency}
                  {order.amount}
                </span>
              </p>
            </div>

            {/* Status Dropdown */}
            <div>
              <select
                value={order.status}
                onChange={(e) => statusHandler(e, order._id)}
                className="w-full px-3 py-2 border border-gray-600 rounded-md text-sm bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option className="text-black" value="Order Placed">
                  Order Placed
                </option>
                <option className="text-black" value="Packing">
                  Packing
                </option>
                <option className="text-black" value="Shipped">
                  Shipped
                </option>
                <option className="text-black" value="Out for delivery">
                  Out for delivery
                </option>
                <option className="text-black" value="Delivered">
                  Delivered
                </option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>

    // <div className="grid gap-4">
    //   {orders?.map((order) => (
    //     <div
    //       key={order._id}
    //       className="p-4 border border-gray-700 rounded-lg flex flex-wrap justify-between"
    //     >
    //       <div>
    //         <img src={assets.upload_area} alt="" className="w-12 mb-2" />

    //         {/* Loop through items */}
    //         {order.items?.map((item, index) => (
    //           <h2 key={index} className="text-lg font-bold text-green-400 mb-1">
    //             {item.name} x {item.quantity} {item.size}
    //           </h2>
    //         ))}

    //         {/* Customer Info */}
    //         <p className="text-sm text-gray-300 mb-1">
    //           {order.address?.firstName} {order.address?.lastName}
    //         </p>
    //         <p className="text-sm text-gray-400 mb-1">{order.address?.email}</p>
    //         <p className="text-sm text-gray-400 mb-2">
    //           {order.address?.street}, {order.address?.city},{" "}
    //           {order.address?.state} — {order.address?.pincode}
    //         </p>
    //         <p>
    //           <span className="font-semibold text-gray-300">Items:</span>{" "}
    //           <span className="text-white">{order.items?.length}</span>
    //         </p>
    //       </div>

    //       <div className="flex flex-wrap justify-between w-full lg:w-1/2">
    //         {/* Order Details */}
    //         <div className="text-sm space-y-1 mb-3">
    //           <p>
    //             <span className="font-semibold text-gray-300">Method:</span>{" "}
    //             <span className="text-white">{order.paymentMethod}</span>
    //           </p>
    //           <p>
    //             <span className="font-semibold text-gray-300">Payment:</span>{" "}
    //             <span
    //               className={
    //                 order.payment ? "text-green-400" : "text-yellow-400"
    //               }
    //             >
    //               {order.payment ? "Paid" : "Pending"}
    //             </span>
    //           </p>
    //           <p>
    //             <span className="font-semibold text-gray-300">Date:</span>{" "}
    //             <span className="text-white">
    //               {new Date(order.date).toLocaleDateString()}
    //             </span>
    //           </p>
    //           <p>
    //             <span className="font-semibold text-gray-300">Total:</span>{" "}
    //             <span className="text-green-400">₹{order.amount}</span>
    //           </p>
    //         </div>

    //         {/* Status Dropdown */}
    //         <div>
    //           <label className="block text-sm font-semibold mb-1 text-gray-300">
    //             Order Status
    //           </label>
    //           <select
    //             value={order.status}
    //             onChange={(e) => handleStatusChange(order._id, e.target.value)}
    //             className="w-full px-3 py-2 border border-gray-600 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-transparent text-white"
    //           >
    //             <option className="text-black" value="Order Placed">
    //               Order Placed
    //             </option>
    //             <option className="text-black" value="Packing">
    //               Packing
    //             </option>
    //             <option className="text-black" value="Shipped">
    //               Shipped
    //             </option>
    //             <option className="text-black" value="Out for delivery">
    //               Out for delivery
    //             </option>
    //             <option className="text-black" value="Delivered">
    //               Delivered
    //             </option>
    //             <option className="text-black" value="Cancelled">
    //               Cancelled
    //             </option>
    //           </select>
    //         </div>
    //       </div>
    //     </div>
    //   ))}
    // </div>
  );
};

export default Orders;
