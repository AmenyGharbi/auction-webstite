import { Caption, Title } from "../../router";
import { commonClassNameOfInput, PrimaryButton } from "../../components/common/Design";
import { UseRedirectLoggedOutUser } from "../../components/hooks/useRedirectLoggedOutUser";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getAllProduct,getProduct,selectProduct, updateProduct, updateProductByAdmin } from "../../redux/features/productSlice";

export const UpdateProductByAdmin = () => {

    UseRedirectLoggedOutUser("/login");
  
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {id} = useParams();
  
    const {isSuccess} = useSelector((state)=>state.product);
  

    const [commission,setCommission] =useState(0);
    const save = async(e) =>{
    e.preventDefault();
    const formData = { commission,
    };
    await dispatch(updateProductByAdmin({formData,id}))
    await dispatch(getAllProduct())
    if (isSuccess){
      navigate("/product/admin")
  }

  };

  useEffect(()=>{
    dispatch(getProduct(id));
  },[dispatch,id])

       
    const saveProduct = async (e) => {
    e.preventDefault();

  };
 
  return (
    <>
      <section className="bg-white shadow-s1 p-8 rounded-xl">
        <Title level={5} className=" font-normal mb-5">
          Update Product
        </Title>
        <hr className="my-5" />
        <div className="create-product">
          <form onSubmit={save}>
            <div className="w-full">
              <Caption className="mb-2">Commission *</Caption>
              <input type="number" name="commission" value={commission} onChange={e=>setCommission(e.target.value)} className={`${commonClassNameOfInput}`} />
            </div>
            <PrimaryButton type="submit" className="rounded-none my-5">
              Update
            </PrimaryButton>
          </form>
        </div>
      </section>
    </>
  );
};
