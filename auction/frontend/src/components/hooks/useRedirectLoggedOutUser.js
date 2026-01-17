import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectIsLoggedIn } from "../../redux/features/authSlice";

export const UseRedirectLoggedOutUser = (path) => {
  const navigate = useNavigate();
  const isLoggedIn = useSelector(selectIsLoggedIn); 
  useEffect(() => {
    if (!isLoggedIn) {
      navigate(path);
    }
  }, [isLoggedIn, path, navigate]);
};
