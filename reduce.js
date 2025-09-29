import React from "react";

export const initialstate = { count: [] };

function ReduceRedex(State, action) {
  switch (action.type) {
    case "INCRE":e
      return { count: [...State.count, action.product] };

    case "DECRE":
      
      return { count: State.count.filter((item) => item.id !== action.id) };

    case "RESET":
      return { count: [] }; 

    default:
      return State;
  }
}

export default ReduceRedex;
