import { useDispatch } from "react-redux";
import { Sidebar } from "../../admin/Sidebar";
import { UseUserProfile } from "../../hooks/useUserProfile";
import { Container } from "../Design";
import { useLocation } from "react-router-dom";
import { getUserProfile } from "../../../redux/features/authSlice";
import { useEffect } from "react";

export const DashboardLayout = ({ children }) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const {role,isLoggedIn} = UseUserProfile();


  useEffect(()=>{
    if (isLoggedIn){
        dispatch(getUserProfile());
    }
    
  },[location,dispatch,isLoggedIn]);

  return (
<>
  <div className="mt-32">
    <Container className="flex h-[calc(130vh-8rem)]">
      <div className="w-[25%] shadow-s1 py-8 p-5 rounded-lg h-full overflow-hidden">
        <Sidebar role={role} />
      </div>
      <div className="w-[75%] px-5 ml-10 rounded-lg overflow-y-auto h-full">
        {children}
      </div>
    </Container>
  </div>
</>

  );
};
