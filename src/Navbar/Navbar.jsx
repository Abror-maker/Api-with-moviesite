import React from 'react'
import "./Navbar.css"
import rasm2 from "./dotts.svg"
import rasm1 from "./search.svg"
import Links from "./Baza"
const Navbar = () => {
  return (
<div className="nav">
    
    <div className='container'>
        <div className="navbar">

      <div className="logo">
        <h1>FLIX<span>GO</span></h1>
      </div>
      <div className="links">
        {
          Links.map((s)=>{
            
            return <a href="">{s.name}</a>
          })
        }
        <img className='nuqtalar' src={rasm2} alt="" />
      </div>
      <div className="right">
        <img className='search' src={rasm1} alt="" />
        <button className='btn'>Sign in</button>
      </div>
        </div>
    </div>
</div>    
    
  )
}

export default Navbar
