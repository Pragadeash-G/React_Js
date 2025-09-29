import React, {  useState } from "react";
import Task from "../task1";

function SimpleLogin(props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cPassword, setCPassword] = useState("");
  const [error, setError] = useState({});
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex = /^[a-zA-Z0-9._%+-]{5,}$/;

  const handleSubmit = (e) => {
    e.preventDefault();

    let newError = {};
    console.log(email, password, error)
    if (!email) {
      console.log("Error : Email is required")
      newError.email = "Email is required";
    }
    else if (!emailRegex.test(email)) { newError.emailRegex = " Email not valid" }
    else if (emailRegex.test(email)) { newError.emailRegex = " Email is valid" }




    if (!password) {
      console.log("Error: Enter the password")
      newError.password = "Password is required"
    }
    else if (password.length <= 5) newError.passwordLength = " Enter 6 char/digits Password "
    else if (!passwordRegex.test(password)) { newError.passwordRegex = " password not valid" }
    else if (passwordRegex.test(password)) { newError.passwordRegex = " password is valid" }




    if (password != cPassword) newError.passwordConfirm = "Password does not match"
    setError(newError);
    console.log(error);

  };
const[username]=useState("praya");


  return (
    <form onSubmit={handleSubmit}>
      <h2>Login Form</h2>

      <input
        type="text"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />
      {error && <p style={{ color: 'red' }}>{error.email}</p>}
      {error && <p style={{ color: 'red' }}>{error.emailRegex}</p>}


      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />
      
      {error && <p style={{ color: 'red' }}>{error.password}</p>}
      {error && <p style={{ color: 'red' }}>{error.passwordLength}</p>}
      {error && <p style={{ color: 'red' }}>{error.passwordRegex}</p>}
      <input
        type="password"
        placeholder="confirm Password"
        value={cPassword}
        onChange={(e) => setCPassword(e.target.value)}

      />
      <br /><br />
      {error && <p style={{ color: 'red' }}>{error.passwordConfirm}</p>}


      <button type="submit">Login</button>
      <p>{props.name}</p>
      <Task name={username}/>
    </form>
  );
}

export default SimpleLogin;