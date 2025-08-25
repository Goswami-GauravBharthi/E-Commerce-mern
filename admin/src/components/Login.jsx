import React, { useState } from "react";
import { backendUrl } from "../App";
import axios from "axios";
import { toast } from "react-toastify";


function Login({ setToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // axios.defaults.withCredentials=true;

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      console.log("click");
      const res = await axios.post(backendUrl + "/api/user/admin", {
        email,
        password,
      });

      if (res.data.success) {
        setToken(res.data.token);
      }else{
        toast.error(res.data.message)
      }

      console.log(res.data);
    } catch (error) {}
  };

  return (
    <div className="min-h-screen flex items-center justify-center w-full ">
      <div className="bg-[#ffffff25] shadow-md rounded-lg px-8 py-6 max-w-md ">
        <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
        <form onSubmit={onSubmitHandler}>
          <div className="mb-3 min-w-72">
            <p className="text-sm font-medium mb-2 ">Email Address</p>
            <input
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-md w-full px-3 py-2 border border-gray-300 outline-none "
              placeholder="your@email.com"
              required
            />
          </div>
          <div className="mb-3 min-w-72">
            <p className="text-sm font-medium mb-2 ">Password</p>
            <input
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-md w-full px-3 py-2 border border-gray-300 outline-none "
              placeholder="Enter your password"
              required
            />
          </div>
          <button
            type="submit"
            className="mt-2 w-full py-2 rounded-md text-white bg-black cursor-pointer"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
