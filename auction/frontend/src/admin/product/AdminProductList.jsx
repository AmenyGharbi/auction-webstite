import { Loader, Title } from "../../router";
import { Table } from "../../components/Table";
import { useDispatch } from "react-redux";
import { UseRedirectLoggedOutUser } from "../../components/hooks/useRedirectLoggedOutUser";
import { getAllProduct } from "../../redux/features/productSlice";
import { useSelector } from "react-redux";
import { useEffect } from "react";

export const AdminProductList = () => {
    UseRedirectLoggedOutUser("/login");
    const dispatch = useDispatch();
    const {products,isloading} = useSelector(state => state.product);
     useEffect(()=>{
        dispatch(getAllProduct());
        },[dispatch]);
   if (isloading){
        return <Loader/>;
      }
    if (products?.length === 0){
      return (
        <div className="flex justify-center items-center h-auto w-auto  ">
          <h2 className="text-xl text-gray-700">No Products Found!</h2>
        </div>
      );
    }
  return (
    <>
      <section className="shadow-s1 p-8 rounded-lg">
        <div className="flex justify-between">
          <Title level={5} className=" font-normal">
            Product Lists
          </Title>
        </div>
        <hr className="my-5" />
        <Table products={products} isAdmin={true}/>
      </section>
    </>
  );
};
