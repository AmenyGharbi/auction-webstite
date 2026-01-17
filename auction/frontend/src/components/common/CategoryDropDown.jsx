import { useDispatch } from "react-redux";
import Select from "react-select";
import { getAllCategory } from "../../redux/features/categorySlice";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { Loader } from "./Loader";

export const CategoryDropDown = (props) => {
  const dispatch = useDispatch();
  const {categories, loading} = useSelector((state)=>state.category);

  useEffect(()=>{
      dispatch(getAllCategory());
    
    },[dispatch]);
  const allCategory=categories?.map((category) => {
    return {
      label:category?.title,
      value: category?._id,
    }
  })

const handleChange = selectedOption =>{
  props.onChange(selectedOption)
}

  return (
    <>
      {loading? <Loader/> : <Select id="category" onChange={handleChange}  options={allCategory} value={props.value}/>}
    </>
  );
};
