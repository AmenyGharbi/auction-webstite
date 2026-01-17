import { PrimaryButton, Caption, Title } from "../../router";
import { commonClassNameOfInput } from "../../components/common/Design";
import { UseRedirectLoggedOutUser } from "../../components/hooks/useRedirectLoggedOutUser";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getAllProduct,getProduct,selectProduct, updateProduct } from "../../redux/features/productSlice";


export const ProductEdit = () => {

  UseRedirectLoggedOutUser("/login");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {id} = useParams();

  const productEdit = useSelector(selectProduct);
  const {isSuccess} = useSelector((state)=>state.product);

  const [product,setProduct] =useState(productEdit);
  const [productImage,setproductImage] =useState("");
  const [imagePreview,setimagePreview] =useState(null);

useEffect(()=>{
  dispatch(getProduct(id));
},[dispatch,id])

useEffect(()=>{
  setProduct(productEdit);
  setimagePreview(productEdit && productEdit.image ? `${productEdit.image.filePath}`: null)
},[productEdit]);

   // eslint-disable-next-line
  const [error,setError] =useState("");
  
  const handleInputChange = (e) => {
    const {name,value} =e.target;
    setProduct({...product, [name]:value});
  };
   const handleImageChange = (e) => {
    setproductImage(e.target.files[0]);
    setimagePreview(URL.createObjectURL(e.target.files[0]));
  };
     
  const saveProduct = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("title", product?.title);
  formData.append("price", product?.price);
  formData.append("lengthpic", product?.lengthpic);
  formData.append("height", product?.height);
  formData.append("width", product?.width);
  formData.append("mediumused", product?.mediumused);
  formData.append("weigth", product?.weigth);
  formData.append("description", product?.description);
  formData.append("image", product?.productImage);

  if (productImage) {
    formData.append("image", productImage);
  };

  await dispatch(updateProduct({id,formData}));
  dispatch(getAllProduct())
  if(isSuccess){
    navigate("/product")
  }

};
  return (
    <>
      <section className="bg-white shadow-s1 p-8 rounded-xl">
        <Title level={5} className=" font-normal mb-5">
          Update Product
        </Title>
        <hr className="my-5" />
        <form onSubmit={saveProduct}>
          <div className="w-full">
            <Caption className="mb-2">Title *</Caption>
            <input type="text" value={product?.title} onChange={handleInputChange} name="title" className={`${commonClassNameOfInput}`} placeholder="Title" required />
          </div>

          <div className="flex items-center gap-5 my-4">
            <div className="w-1/2">
              <Caption className="mb-2">Height (cm) </Caption>
              <input type="number" value={product?.height} onChange={handleInputChange}  name="height" placeholder="height" className={`${commonClassNameOfInput}`} />
            </div>
            <div className="w-1/2">
              <Caption className="mb-2">Length (cm) </Caption>
              <input type="number" value={product?.lengthpic} onChange={handleInputChange}  name="lengthpic" placeholder="Length" className={`${commonClassNameOfInput}`} />
            </div>
          </div>
          <div className="flex items-center gap-5 my-4">
            <div className="w-1/2">
              <Caption className="mb-2">Width (cm) </Caption>
              <input type="number"  value={product?.width} onChange={handleInputChange} name="width" placeholder="width" className={`${commonClassNameOfInput}`} />
            </div>
            <div className="w-1/2">
              <Caption className="mb-2">
                Medium used <span className=" text-purple-400 italic">(Typically, pencil, ink, charcoal or other)</span>
              </Caption>
              <input type="text"  value={product?.mediumused} onChange={handleInputChange}  name="mediumused" placeholder="Medium used" className={commonClassNameOfInput} />
            </div>
          </div>
          <div className="flex items-center gap-5 mt-4">
            <div className="w-1/2">
              <Caption className="mb-2">
                Weight of piece <span className=" text-purple-400 italic">(kg)</span>
              </Caption>
              <input type="number"  value={product?.weigth} onChange={handleInputChange}  name="weigth" placeholder="weigth" className={`${commonClassNameOfInput}`} />
            </div>
            <div className="w-1/2">
              <Caption className="mb-2">Price Range*</Caption>
              <input type="number"  value={product?.price} onChange={handleInputChange} name="price" className={`${commonClassNameOfInput}`} placeholder="Price" required />
            </div>
          </div>

          <div>
            <Caption className="mb-2">Description *</Caption>
            <textarea name="description"  value={product?.description} onChange={handleInputChange} className={`${commonClassNameOfInput}`} cols="30" rows="5"></textarea>
          </div>
          <div>
            <Caption className="mb-2">Image </Caption>
            <input type="file" className={`${commonClassNameOfInput}`} name="image" onChange={(e) => handleImageChange(e)} />
          {imagePreview !== null ? (
  <div>
    <img src={imagePreview} alt="" className="mt-5 rounded-lg " />
  </div>
) : (
  <p>No Image set for this product to update</p>
)}
          </div>
          <PrimaryButton type="submit"  className="rounded-none my-5">
            Update
          </PrimaryButton>
        </form>
      </section>
    </>
  );
};
