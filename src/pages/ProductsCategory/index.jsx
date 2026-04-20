import React, { useEffect } from "react";
import { NavBar } from "../../components/NavBar";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { fetchProducts } from "../../redux/fetchProducts";
import { CardItem } from "../../components/CardItem/idnex";
import { CardSkeletonLoader } from "../../components/Loader/CardSkeletonLoader";
import { fetchCategoryProduct } from "../../redux/fetchCategoryProduct";
import { Footer } from "../../components/Footer";

export const ProductsCategory = () => {

  const { category } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const productsData = useSelector((state) => state.productsList);
  const categoryProducts = useSelector((state) => state.categoryProducts);
  
  useEffect(() => {
    dispatch(fetchCategoryProduct(category));
  }, []);

  return (
    <div>
      <NavBar />
      <div className="p-3 flex justify-between flex-wrap">
        <button onClick={() => navigate(-1)} className="cursor-pointer flex flex-wrap font-semibold">
          <ArrowLeft /> back</button>
          <h3>Category: <span className="font-bold italic capitalize" >{category}</span></h3>
      </div>

      <div>
              {categoryProducts.isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {Array.from({ length: 10 }, (_, i) => <CardSkeletonLoader />)}
                </div>
              ) : categoryProducts.data?.products?.length > 0 ? (
                <div className="p-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {categoryProducts?.data?.products?.map((item) => (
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
