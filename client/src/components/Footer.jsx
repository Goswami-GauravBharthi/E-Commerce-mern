import { Link } from "react-router-dom";
import { assets } from "../assets/frontend_assets/assets";

export default function Footer() {
  return (
    <footer className=" w-full text-gray-500 pt-20">
      <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500/30 pb-6">
        <div className="">
          <img src={assets.logo} alt="" className="w-50" />
          <p className="mt-6 text-sm ">
            Shop the latest fashion trends with us. Enjoy premium quality
            products, secure checkout, fast delivery, and dedicated customer
            support for your perfect shopping experience
          </p>
        </div>
        <div className="flex-1 flex items-start justify-between gap-10 md:gap-20">
          <div>
            <h2 className="font-medium mb-5 text-green-400 text-xl">COMPANY</h2>
            <ul className="text-sm grid grid-rows-4 gap-2">
              <Link to="/">Home</Link>
              <Link to="/about">About us</Link>
              <Link to="/contact">Contact us</Link>
              <Link to="/collection">Collections</Link>
            </ul>
          </div>
          <div>
            <h2 className="font-medium mb-5 text-green-400 text-xl">
              GET IN TOUCH
            </h2>
            <div className="text-sm space-y-2">
              <p>+1-212-456-7890</p>
              <p>contact@example.com</p>
            </div>
          </div>
        </div>
      </div>
      <p className="pt-4 text-center text-xs md:text-sm pb-5">
        Copyright 2025 © Geloura . All Right Reserved.
      </p>
    </footer>
  );
}
