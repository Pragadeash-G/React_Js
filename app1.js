import React from "react";
import "./app1.css"
import { Route, Routes, Link, useNavigate } from "react-router-dom";
import { Store } from "./store";
// import { Pad } from "./ipad";
// import { User } from "./user";
import {lazy} from "react"
const Home = lazy(()=>import("./LoadLazy/home"));
const About = lazy(()=>import("./LoadLazy/about"));
const Contact = lazy(()=>import("./LoadLazy/contact"));

export const Header = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="Header">

        <nav className="menu">
          <ul className="ulHeader">
            <Link path="/"><li>
              <img src={"https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png"} height={"30px"} alt="Apple logo"></ img>
            </li></Link>
            <li><a href="Header.js" >Home</a></li>
            <Link to={"/store"}><li>Store</li></Link>
            <Link to={"/user/17"}><li>Ipad</li></Link>
            <li>Iphone</li>
            <li>Vision</li>
            <li>Airpods</li>
            <li>TV & Home</li>
            <li>Entertainment</li>
            <li>Accessories</li>
            <li>Support</li>
          </ul>
        </nav>
      </div>
      {/* <Routes>
        <Route path="/" />
        <Route path="/store/*" element={<Store />} />
        <Route path="/ipad" element={<Pad />} />
        <Route path="/user/:id" element={<User />} />
      </Routes> */}
      <button className={"storeBtn"} onClick={() => {
        navigate("/store");
      }}>Store</button>

      <button onClick={() => {
        navigate("/ipad");
      }}>Ipad</button>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
      </Routes>
      <Store/>

    </>
  );
}