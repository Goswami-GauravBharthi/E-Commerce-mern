import React from 'react'
import { assets } from '../assets/admin_assets/assets'

function Navbar({setToken}) {
  return (
    <div className="flex items-center py-2 px-[4%] justify-between ">
      {/* <img src={assets.logo} alt="" className="w-[max(10%,80px)]" /> */}
      <h1 className="text-xl md:text-3xl  font-extrabold bg-gradient-to-r from-lime-400 via-emerald-500 to-green-700 bg-clip-text text-transparent animate-pulse drop-shadow-lg">
        Geloura Admin
      </h1>
      <button
        onClick={() => setToken("")}
        className="bg-pink-700 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full cursor-pointer hover:bg-pink-900 transition-all "
      >
        Logout
      </button>
    </div>
  );
}

export default Navbar