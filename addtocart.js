import React, { useEffect, useReducer } from "react";
import { reducer, initialState } from "./component/action";

function ProductCart() {
  const products = [
    { id: 1, name: "Diary Milk", price: 10 },
    { id: 2, name: "Ferraro Roacher", price: 240 },
    { id: 3, name: "Kinder Joy", price: 35 },
  ]
  const [state, dispatch] = useReducer(reducer, initialState);
  useEffect(() => {
    console.log(state);
  }, [state]);
  return (
    <>
      {products.map((pro) => (
        <div key={pro.id} className={"prd"}>
          {pro.name}:₹{pro.price}
          <br></br>
          <button onClick={() => {
            dispatch({ type: "ADD", product: pro })
          }}>Add to Cart</button>
          <br></br>
          
          <br></br>
        </div>
      ))}
      <hr />
      <button onClick={() => {
        dispatch({ type: "CLEAR" ,cart:[]})
      }}>Clear</button>
      {state.cart.map((item) => (
        <li key={item.id} >
          {item.name} - ${item.price}
          <button onClick={() => {
            dispatch({ type: "REMOVE", id:item.id})
          }}>Remove</button>
        </li>
      ))}
    </>
  )

}
export default ProductCart;
