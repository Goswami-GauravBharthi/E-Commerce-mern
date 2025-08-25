import React from "react";
import { RiExchangeFundsFill } from "react-icons/ri";
import { BiSolidCalendarCheck } from "react-icons/bi";
import { RiCustomerServiceLine } from "react-icons/ri";

function OurPolicy() {
  return (
    <div className="flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-14 md:py-20 text-xs sm:text-sm md:text-lg text-green-400">
      <div className="hover:bg-green-400/20 hover:rounded-2xl transition-all ease-in-out duration-500 p-2">
        <RiExchangeFundsFill className="m-auto w-12 text-6xl" />
        <p className="font-semibold">Easy Exchange Policy</p>
        <p className="text-green-100">
          We We offer hassle free exchange policy
        </p>
      </div>

      <div className="hover:bg-green-400/20 hover:rounded-2xl transition-all ease-in-out duration-500 p-2">
        <BiSolidCalendarCheck className="m-auto w-12 text-6xl" />
        <p className="font-semibold">7 Days Return Policy</p>
        <p className="text-green-100">We provide 7 days free return policy</p>
      </div>

      <div className="hover:bg-green-400/20 hover:rounded-2xl transition-all ease-in-out duration-500 p-2">
        <RiCustomerServiceLine className="m-auto w-12 text-6xl" />
        <p className="font-semibold">Best customer support</p>
        <p className="text-green-100">we provide 24/7 customer support</p>
      </div>
    </div>
  );
}

export default OurPolicy;
