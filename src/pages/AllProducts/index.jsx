import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchProducts } from "../../redux/fetchProducts";
import { ArrowLeft } from "lucide-react";
import { NavBar } from "../../components/NavBar";
import { CardSkeletonLoader } from "../../components/Loader/CardSkeletonLoader";
import { CardItem } from "../../components/CardItem/idnex";
import { Footer } from "../../components/Footer";

export const AllProducts = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const productsData = useSelector((state) => state.productsList);

  useEffect(() => {
    if (!productsData.data?.products?.length > 0) {
      dispatch(fetchProducts());
    }
  }, []);

  return (
    <div>
      <NavBar />
      <div className="p-3">
        <button onClick={() => navigate(-1)}
          className="cursor-pointer flex flex-wrap font-semibold">
          <ArrowLeft /> back</button>
      </div>
      <div>
        {productsData.isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }, (_, i) => <CardSkeletonLoader />)}
          </div>
        ) : productsData.data?.products?.length > 0 ? (
          <div className="p-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {productsData?.data?.products?.map((item) => (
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
      </div>
      <Footer />
    </div>
  );
};
