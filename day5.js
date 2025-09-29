import React from "react";




function Day() {
  // let a = ["apple ", "banana ", "guava ", "cherry ", "dates ", "strawberry ", "blueberry ", "drangon fruit "];
  // let b = [10 , 20, 30, 40, 50, 60, 70]
  // return (

  //   <div>
  //     {a.map((fruit ,index)=>(
  //     <h1>
  //       {fruit}-{b[index]}
          
  //       </h1>
  //     ))
  //   }
      
  //     {a}<br></br>
      
  //     {a[4]}RS 
  //     {b[4]}/KG
  //   </div>
  // )
  let arr=[1,2,3,4,5,6,7,8];
  let arr2=[];
  arr.splice(1,5)
  
  // console.log(arr.shift()); // remove the first element 
  // console.log(arr);
  // console.log(arr.pop()) // remove the last element 
  // console.log(arr);
  // console.log(arr.unshift(0)) // add the any value in the first element 
  // console.log(arr);
  console.log(arr2.push(arr)) // add any value in the last element 
  console.log(arr);
  
  
}
export default Day;