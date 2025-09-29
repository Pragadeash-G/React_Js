
// function Day() {

//   return (
//     <>

//       <button onClick={clearTimeinterval}>water</button> 
//     </>

//   )
  

// }
// // var timer = setTimeout(() => { console.log("Hello with delay") }, 5000)
// function clearTimeinterval() {
//   alert("Hello alert");
//   // console.log("hello After the delay")
//   // clearTimeout(timer);

// }
import React, { useEffect, useState } from "react";

const State=() =>{
  const [count, setCount] = useState(0);

  // function clicabale() {
  //   setOpen(open + 1);
  // }
  // function decreasiable() {
  //   setOpen(open - 1);

  // }
  useEffect(()=>{
    console.log(`Count changed for count ${count}`);
  },[count]);

  function alertMsg(){
    setCount(count + 1);
    alert(`${count}`)
  }

  return (
    <>
      {/* <h1>{open}</h1>
      <p>{open}</p> */}
      <button onClick={alertMsg}>Alert</button>
      {/* <button onClick={clicabale}>Open</button>
      <button onClick={decreasiable}>Decrease</button> */}
      <button onClick={alertMsg}>with dependency</button>
      <button onClick={alertMsg}>without dependecy</button>
      <button onClick={alertMsg}>Empty dependency </button>
    </>
  );
}

export default State;



// export default Day;

