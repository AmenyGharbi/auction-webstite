import { TiEyeOutline } from "react-icons/ti";
import { CiEdit } from "react-icons/ci";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { NavLink } from "react-router-dom";

export const Table = ({products,isWon,isAdmin,handleSellProduct,handleDeleteProduct}) => {
     
  return (
    <>
      <div className="relative overflow-x-auto rounded-lg">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-100">
            <tr>
              <th scope="col" className="px-6 py-5">
                Title
              </th>
              <th scope="col" className="px-6 py-3">
                Commission
              </th>
              <th scope="col" className="px-6 py-3">
                Original Price
              </th>
              <th scope="col" className="px-6 py-3">
                Current Bidding (USD)
              </th>
              <th scope="col" className="px-6 py-3">
                Image
              </th>
           
  
              {!isWon&&(
                <>
                <th scope="col" className="px-6 py-3">
                Verify
                </th>
                 {!isAdmin&&( <th scope="col" className="px-6 py-3">
                Sold
                </th>)}
                   <th scope="col" className="px-6 py-3">
                Action
              </th>
              </>
              )}
           
            </tr>
          </thead>
<tbody>
  {products?.map((product, index) => {

    return (
      <tr className="bg-white border-b hover:bg-gray-50" key={index}>
        <td className="px-6 py-4">{product?.title?.slice(0, 15)}...</td>
        <td className="px-6 py-4">{product?.commission}</td>
        <td className="px-6 py-4">{product?.price}</td>
        <td className="px-6 py-4">{product?.biddingPrice}</td>

        <td className="px-6 py-4">
          <img
            className="w-10 h-10"
            src={product?.image?.filePath}
            alt="Product"
          />
        </td>

        {!isWon && (
          <td className="px-6 py-4">
  {product?.isverify ? (
    <div className="flex items-center">
      <div className="h-2.5 w-2.5 rounded-full bg-[#241C37] me-2"></div> Yes
    </div>
  ) : (
    <div className="flex items-center">
      <div className="h-2.5 w-2.5 rounded-full bg-red-500 me-2"></div> No
    </div>
  )}
</td>

        )}

        {!isAdmin && (
          <td className="px-6 py-4">
            {product?.isSoldout ? (
              <button
                className="bg-red-500 text-white py-1 px-3 rounded-lg"
                disabled
              >
                Sold out
              </button>
            ) : (
             <button
  onClick={() => handleSellProduct(product._id)}
  disabled={!product?.isverify}
  className={`py-1 px-3 rounded-lg ${
    product?.isverify
      ? "bg-[#241C37] text-white"
      : "bg-gray-400 text-black cursor-not-allowed"
  }`}
>
  Sell
</button>

            )}
          </td>
        )}

        <td className="px-6 py-4 text-center flex items-center gap-3 mt-1">
        
        
          <NavLink to="#" className="font-medium text-indigo-500">
            <TiEyeOutline size={25} />
          </NavLink>
{isAdmin ? (<NavLink to={`/product/admin/update/${product?._id}`}  type="button"  className="font-medium text-green-500">
            <CiEdit size={25} />
          </NavLink>

):
<NavLink to={`/product/update/${product?._id}`} type="button" className="font-medium text-green-500">
            <CiEdit size={25} />
          </NavLink>
  }
          
          <button className="font-medium text-red-500" onClick={() => handleDeleteProduct(product._id)}>
            <MdOutlineDeleteOutline size={25} />
          </button>
        </td>
      </tr>
    );
  })}
</tbody>


        </table>
      </div>
    </>
  );
};
