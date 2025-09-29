import React from "react";
import { useNavigate, useParams } from "react-router-dom";
export const Pad=()=>{
  const navigate=useNavigate();
  const userID = useParams();
  return(
    <>
    <h1>this is the Ipad page</h1>
    </>
  )
}