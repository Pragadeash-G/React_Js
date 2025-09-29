import logo from './logo.svg';
import './App.css';
// import { ReduceRedux } from './reduce';
// import { Task } from './task';
// import { TOdo } from './Todo';
// import ProductCart from './addtocart';

// import SimpleLogin from './component/registerform';
// import Task from './task1';
// import { createContext} from 'react';
// import SimpleLogin from './component/registerform';
// import { ChildA } from './childA';
// import Mapp from "./Sample";
// import State from "./day6"
// // import State from './state'
// import Counter from "./day7"
// import JSForm from './form';
// import { useState } from 'react';
// import Timer from './classbasedComponent';
// import { Header } from './header';
// import useCounter from './useCounter';
// import { Header } from './app1';
// import { Fun } from './childB';
// const themeEnv = process.env.REACT_APP_THEME;
//prakash weds subashree
import { Provider } from 'react-redux';
import { Store } from './StoreRedux';

import { ChildrenForRedux } from './ChildrenForRedux';


//this code is already return in the vs code ;
// export const userContext = createContext();
function App() {
  // const username = {
  //   name: "pragadeash",
  //   age: 19
  // }
  return (
    
    // <>
    <>
    <Provider store={Store}>
      <ChildrenForRedux />
    </Provider>
    {/* <ReduceRedux/> */}

     {/* <div> */}
       {/* <TOdo/> */}
         {/* <ProductCart/> */}
         {/* <Task name="Praga" email="pragadeash@gmail.com" age="19"/> */}
        

       {/* <Header/> */}
         {/* <userContext.Provider value={username}>
          
           <Fun/>
         </userContext.Provider> */}
       {/* </div> */}
       {/* <useCounter /> */}
     {/* </> */}
    

    
       {/* <button onClick={()=>setTheme(!theme)}>DarkTheme</button>
     <JSForm theme={theme}/>
       <JSForm/>  */}
       

      </>
    // <div className="App">
    // <header>   */}

    // {/* // <Mapp /> */}
    //  {/* <Day /> */}
    //  {/* < Praga/> */}
    //  {/* <State /> */}
    // {/* <Counter/> */}



    //  {/* <Header/> */}
    //  {/* <SimpleLogin/> */}


    //   {/* <p>
    //     Hello this is from PRAGADEASH
    //   </p>
    //   <a
    //     className="App-link"
    //     href="https://reactjs.org"
    //     target="_blank"
    //     rel="noopener noreferrer"
    //   >
    //     KNOWLEDGE
    //   </a> */}
    // {/* </header> */}
    // </div>
  );
}

export default App;
