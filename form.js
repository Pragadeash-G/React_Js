import { useRef } from "react"
import './form1.css'
import Jschild from "./jschild";

function JSForm(props) {
  const nameRef = useRef();
  const passRef = useRef();

  // const [user, setUser] = useState(' ');
  // function handlechangeUserName(e) {
  //   console.log(e.target.value);
  //   setUser(e.target.value)
  // }

  // function handlechangePass(e) {
  //   console.log(e.target.value)
  // }
  function submitaction(e) {
    e.preventDefault();
    // console.log(e);
    // console.log(e.target[0].value)
    console.log("name",nameRef.current.value);
    console.log("pass",passRef.current.value);
  }
  console.log(props.theme);
  function recieve(props){
    console.log(props)
  }
  return (
    <>
      <form onSubmit={submitaction} className={props.theme ? 'box':'boxlight' }>
        {/* <h4>USERNAME:
          <input type="text" name="username" ref={nameRef} required className="inputfield" /></h4>
        
        
        <h4>PASSWORD:
          <input type="password" name="pass" id="" ref={passRef} required className="inputfield" /></h4>
        
        <button type="submit" className="btn">Submit</button> */}
      </form>
      {/* <h1>Hi </h1> */}
      {/* <Jschild theme={props.theme} sendToParent={recieve}/> */}
      
    </>
    
    
  )
}

export default JSForm;