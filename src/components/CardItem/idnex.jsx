import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export const CardItem = ({item}) => {
  
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleAddtoCart = (item)=>{
        console.log("item", item)
    }

    return (
    <div key={item.title} className="bg-white border border-gray-200 rounded-lg min-h-75 cursor-pointer
        hover:shadow-sm hover:border-[#1a99d0] hover:translate-0.5">
      <div className="overflow-hidden text-white rounded-md bg-[#f5f5f5] flex justify-center">
        <img onClick={()=>navigate(`/product/${item.id}`)}
         src={item?.images?.[0]} alt={item?.title ? item?.title : "product"} className="object-contain h-40" />
      </div>
      <div className="p-4">
        <h2 className="mb-2 text-black text-md md:text-base font-semibold">{item?.title ? item?.title : "-"}</h2>
        <span>₹ {item?.price ? item?.price : "-"}</span>
        <hr className="text-gray-200 mt-2" />
      </div>
      <div className="p-4 flex flex-wrap justify-between">
        <span className="text-[#6ebd7f] font-bold">Save {item?.discountPercentage ? item?.discountPercentage : "-"} %</span>
        <button className="text-white bg-black rounded-4xl p-2 cursor-pointer" onClick={()=>handleAddtoCart(item)}>Add to Cart</button>
      </div>
    </div>
  );
};
