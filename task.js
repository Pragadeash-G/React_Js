import React, { useContext, useState } from "react";
import { userContext } from "./App";
import useCounter from "./useCounter";

export const Fun = () => {
  const user = useContext(userContext);
  const { reset } = useCounter(0);

  return (
    <>

      <button onClick={reset}>reset</button>
      <h1>This is the child two Name: {user.name}, Age: {user.age}</h1>
    </>
  );
};
