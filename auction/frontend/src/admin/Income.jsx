import { useSelector } from "react-redux";
import { Title } from "../router";
import { CgDollar } from "react-icons/cg";
import { useDispatch } from "react-redux";
import { getIncome } from "../redux/features/authSlice";
import { UseRedirectLoggedOutUser } from "../components/hooks/useRedirectLoggedOutUser";
import { useEffect } from "react";


export const Income = () => {


  UseRedirectLoggedOutUser("/login");

  const {income} =useSelector((state) => state.auth);
  const dispatch = useDispatch();
 

  useEffect(()=>{
      dispatch(getIncome());
   
    },[dispatch]);

  return (
    <>
      <section>
        <div className="shadow-s1 p-8 rounded-lg  mb-12">
          <Title level={5} className=" font-normal">
            Commission Income
          </Title>

          <div className="shadow-s3 py-16 my-16 border border-blue bg-[#e6f3ff] p-8 flex items-center text-center justify-center gap-5 flex-col rounded-xl">
            <CgDollar size={80} className="text-[#0074d9]" />
            <div>
              <Title level={1}>${income?.commissionBalance}</Title>
              <Title>Total Income</Title>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
