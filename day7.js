 import React,{Component} from "react";
class Counter extends Component{
  constructor(props){
    super(props);
    this.state = {
      count: 0,
      name: "Praga",
      age: 18
    };
  }
  
  increment =()=>{
    this.setState({count: this.state.count + 10});
  };
  decrement = () => {
    this.setState({ count: this.state.count - 10 });
  };
  render(){
    return(
      <div>
        <h2>Name : {this.state.name}</h2>
        <h2>Age : {this.state.age}</h2>
        <h2>Class Counter: {this.state.count}</h2>
        <button onClick={this.increment}>+10</button><br></br>
        <button onClick={this.decrement}>-10</button>
      </div>
    )
  }
}
export default Counter;