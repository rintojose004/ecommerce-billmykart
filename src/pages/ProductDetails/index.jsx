import { ArrowLeft } from "lucide-react";
import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { NavBar } from "../../components/NavBar";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductDetails } from "../../redux/fetchProductDetails";
import { CircleLoader } from "../../components/Loader/CircleLoader";
import { Footer } from "../../components/Footer";

export const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const productData = useSelector((state) => state.productDetails);

  const handleAddtoCart = (item)=>{
    console.log(item)
  }

  useEffect(() => {
    dispatch(fetchProductDetails(id));
  }, [id]);

  return (
    <div className="p-3">
      <NavBar />
      <div className="pt-3">
        <button
          onClick={() => navigate(-1)}
          className="cursor-pointer flex flex-wrap font-semibold"
        >
          <ArrowLeft /> back
        </button>
      </div>
      <div>
        {productData.isLoading ? (
          <div className="flex justify-center items-center min-h-60">
            <CircleLoader />
          </div>
        ) : productData.data?.title || productData.data?.images?.[0] ? (
          <>
            <div className="flex justify-center items-center">
              <img src={productData.data?.images?.[0]} alt={productData.data?.title ?? "product"}
                className="object-contain h-60" />
            </div>
              <h3 className="text-3xl mt-3 font-semibold" >{productData.data?.title ? productData.data?.title : "-"}</h3>
              <h3 className="text-2xl mt-3 font-semibold italic" >₹ {productData.data?.price ? productData.data?.price : "-"}</h3>
              <h3 className="text-lg mt-3" >Warranty: <span className="font-semibold" >{productData.data?.warrantyInformation ?
               productData.data?.warrantyInformation : "-"}</span></h3>
              <h3 className="text-base mt-3 font-semibold" >Minimum Order Quantity: {productData.data?.minimumOrderQuantity
               ? productData.data?.minimumOrderQuantity : "-"}</h3>
              <h3 className="text-lg mt-3" >{productData.data?.description ?
               productData.data?.description : "-"}</h3>
              <button className="text-white bg-black rounded-4xl p-2 cursor-pointer mt-3"
               onClick={()=>handleAddtoCart(productData?.data)}>Add to Cart</button>
                </>
              ) : (
          <p className="text-center h-20 font-semibold italic">
            No item Found
          </p>
        )}
      </div>
    </div>
  );
};
