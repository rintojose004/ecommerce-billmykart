import React from "react";

export const Footer = () => {
  return (
    <div className="bg-[#008ecc] h-auto p-3">
      <div className="text-white flex flex-wrap justify-between gap-3">
        <div className="">
          <h3 className="text-3xl">Mega Mart</h3>
          <div className="mt-4">
            <h4>Contact Us</h4>
          </div>
        </div>
        <div className="">
          <h3 className="text-lg">Most Popular Categories</h3>
        </div>
        <div className="">
          <h3 className="text-lg">Customer Services</h3>
        </div>
      </div>
    </div>
  );
};
