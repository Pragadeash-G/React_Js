import React ,{ useState} from "react";

function Task(props){
  const [username,setuserName] = useState("");
 const [email, setEmail] = useState("");
 const [password, setPassword]=useState("");
 const [age , setAge]=useState("");
 const [error,setError]=useState({});
const userRegex = /^[a-zA-Z]{2,}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const passwordRegex = /^[0-9._%+-]{8,}$/;

 const handleSubmit = (e)=>{
  e.preventDefault();
  let newError = {};
  console.log(email,password,error,username);
   if (!userRegex.test(username)) {
     newError.userRegex = " Error : Enter the character";
     }
   if (!emailRegex.test(email)) {
     newError.emailRegex = " Email not valid";
   }
   if (!passwordRegex.test(password)) {
     newError.passwordRegex = " Password not valid";
   }
   if(age<=16){
     console.log("Error : age is lower")
     newError.age = "Age is Minimum";
   }


   setError(newError);
   console.log(error);
 }
  return (
    <form onSubmit={handleSubmit} style={{textAlign:"center"}}>
      <h2>Login Form</h2>
      <input
        type="text"
        placeholder="Enter Username"
        value={username}
        onChange={(e) => setuserName(e.target.value)}
      />
      {error && <p style={{ color: 'red' }}>{error.userRegex}</p>}

      
      
      <input
        type="number"
        placeholder="Enter age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <br /><br />
      {error && <p style={{ color: 'red' }}>{error.age}</p>}

      <input
        type="text"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />
      {error && <p style={{ color: 'red' }}>{error.emailRegex}</p>}


      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      {error && <p style={{ color: 'red' }}>{error.passwordRegex}</p>}

      <button type="submit">Login</button>
      <button type="button">Register</button>
      <p>{props.name}</p>
    </form>
  );

}
export default Task;