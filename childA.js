import React from "react";
import { Fun } from "./childB";
import useCounter from "./useCounter";

 export const ChildA =()=>{
  const {count,increment,decrement,reset}=useCounter(0)
   return(
    <>
    <h1>This is the child A value </h1>
    <h1>{count}</h1>
    <button onClick={increment}>increment</button>
    <button onClick={decrement}>decrement</button>
    <button onClick={reset}>reset</button>
    <Fun/>
    </>
   )
 }
