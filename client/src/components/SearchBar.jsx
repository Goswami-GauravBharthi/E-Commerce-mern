import React, { useEffect, useState } from "react";
import { useShopContext } from "../context/ShopContext";
import { CiSearch } from "react-icons/ci";
import { RxCross1 } from "react-icons/rx";
import { useLocation, useNavigate } from "react-router-dom";

function SearchBar() {
  const { showSearch, setShowSearch, search, setSearch } = useShopContext();

  const [visible, setVisible] = useState(false);
  const location = useLocation();
  const navigate=useNavigate();

  useEffect(() => {
    if (location.pathname.includes("collection") ) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location]);

  return showSearch && visible ? (
    <div className="border-t text-center ">
      <div className="inline-flex items-center justify-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Search"
          className="flex-1 outline-none text-sm bg-inherit"
        />
        <CiSearch className="text-2xl cursor-pointer inline" />
      </div>
      <RxCross1
        onClick={() => setShowSearch(false)}
        className="text-xl cursor-pointer inline"
      />
    </div>
  ) : null;
}

export default SearchBar;
