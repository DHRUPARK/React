import React from 'react';
import './App.css';
import Menu from "./Menu";
import About from './About';
import Contact from './Contact';
import { BrowserRouter, Route,Routes } from 'react-router-dom';


function App() {
  return (
    <BrowserRouter>
      <div >
       <Menu />
      
        <Routes>
        
       
        <Route  exact path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
        </Routes>
        
      </div>
    </BrowserRouter>
  );
}
const Home = () => {
  return (
    <div className="Contactstyle">
      <h1>Welcome to home page</h1>
    </div>
  )
}
export default App;
