import React from "react";
import { ListFilter, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const NavBar = () => {

    const navigate = useNavigate();

  return (
    <div className="flex justify-between flex-wrap bg-white border-b p-3">
      <div className="col-span-3">
        <ListFilter color="#008ecc" />
      </div>
      <div>
        <input className="p-2 bg-[#f3f9fb] w-90" placeholder="Search Products..." />
      </div>
      <div className="flex items-center gap-2 justify-end flex-wrap">
        <h3 className="cursor-pointer">SignUp / SignIn</h3>
        <button onClick={()=>navigate("/cart")} className="flex justify-center items-center gap-2 cursor-pointer">
          <ShoppingCart /> Cart
        </button>
      </div>
    </div>
  );
};
