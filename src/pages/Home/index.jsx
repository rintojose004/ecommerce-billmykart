import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../redux/fetchProducts";
import { NavBar } from "../../components/NavBar";
import { ChevronRight, LoaderCircle } from "lucide-react";
import { CardItem } from "../../components/CardItem/idnex";
import { CardSkeletonLoader } from "../../components/Loader/CardSkeletonLoader";
import { useNavigate } from "react-router-dom";
import { Footer } from "../../components/Footer";

export const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const productsData = useSelector((state) => state.productsList);

  const totalCategories = productsData.data?.products?.map((obj) => obj.category).reduce((acc, curr) => {
    if (!acc.includes(curr)) {
      acc.push(curr);
    }
    return acc;
  }, []);

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  return (
    <div>
      {/* navbar with search field */}
      <NavBar />
      <div className="p-5">
        {/* products lists 5 items */}
        {productsData.isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: 5 }, (_, i) => (
              <CardSkeletonLoader key={i} />
            ))}
          </div>
        ) : productsData.data?.products?.length > 0 ? (
          <div className="mt-4" >
            <div className="flex justify-between items-center flex-wrap">
              <h3 className="text-2xl font-medium">
                Grab the best <span className="text-[#1a99d0]">Deals</span>
              </h3>
              <h3 className="flex gap-1 cursor-pointer" onClick={() => navigate("/products/all")}>
                View All <ChevronRight className="text-[#1a99d0]" />{" "}
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-4">
              {productsData?.data?.products?.slice(0, 5)?.map((item) => (
                <div key={item.id} className="mt-4">
                  <CardItem item={item} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-center h-20 font-semibold italic">
            No items Found
          </p>
        )}

        <div className="flex justify-between items-center flex-wrap mt-10">
          <h3 className="text-2xl font-medium">
            Shop from <span className="text-[#1a99d0]">Categories</span>
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-4 justify-center">
          {totalCategories?.map((item, index) => (
            <div key={index} onClick={()=>navigate(`/products/${item}`)} className="mt-4 flex justify-center items-center">
              <div className="h-40 w-40 bg-red-200 rounded-full flex justify-center items-center font-bold italic cursor-pointer">
                <h3 className="capitalize">{item}</h3>
              </div>
            </div>
          ))}
        </div>

      </div>
      <Footer />
    </div>
  );
};
