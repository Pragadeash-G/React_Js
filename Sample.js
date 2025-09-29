import React from "react";
function Mapp() {
  // let number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  // let answer = number.reduce((a,b) => a + b,1 ); // normal reduce function

  // let number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  // let answer = number.reduce((a, b) => a > b ? a:b); // reduce to make the maximum
  // let answer = number.filter(x => x % 2 == 0); // filter
  // setTimeout(() => {
  //   console.log("Hello with delay")
  // }, 5000)


  // for (let i = 0; i <= answer.length; i++) {
  //   if (answer[i] == 0) console.log("even"); // by use the length to find the odd or even 
  //   else console.log("odd");
  // }

  // promises operation:

  // fetch('http://api.nettoolkit.com/v1/account/test-api-keys') // values
  // fetch('https://jsonplaceholder.typicode.com/users')
  // .then(res =>{
  //   if(!res.ok){
  //     console.log("response failed network"); //try catch block
  //   }
  //   return res.json();
  // }).then(data=>{console.log(data)})
  // .catch(err=>{console.log("Error : ",err)})
  // .finally(()=>{console.log("Task completed")});
  // .then(res =>res.json())
  // .then(json => console.log(json));


  // console.log(answer)
  // }

  //spread operators

  //   const car = {
  //     vari: "top model",
  //     color: "red",
  //   }
  //   const sus = {
  //     suspension: "high level"
  //   }
  //   const copy = { ...car, ...sus }
  //   console.log(copy)

  let a = Number(prompt("Enter the Number:"));
  let b = Number(prompt("Enter the Number:"));
  console.log(a + b);
}

export default Mapp; 
