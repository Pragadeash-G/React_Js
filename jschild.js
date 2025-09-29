import React from "react";
const Jschild = ({sendToParent})=>{
  const handle=()=>{

    sendToParent("This value is transfer to the parent from the children")
  }
  return(
    <>
    <h1>JSFORM CHILD</h1>
    <button onClick={handle}>Send</button>
    </>
  )

}
export default Jschild