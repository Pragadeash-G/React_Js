import React from "react";
import { BuyNow } from "./buynow";
import { Route, Routes, Link } from "react-router-dom";

export const Store=()=>{
  return(
    <>
    <h1>This is the store </h1>
    <nav>
      <Link to="BuyNow"><button>Buy Now</button></Link>

    </nav>
    <Routes>
      <Route path="BuyNow" element={<BuyNow />}/>
    </Routes>
    </>
  )
}