import React from 'react'
import './Hero.css'
import left from './Left.svg'
import right from './Right.svg'
import  Cards from "./Baza"
const Hero = () => {
  return (
    <div className='hero-bg'>
      
      <div className="content">
        <div className="top">
            <div className="title">
               <span>New items </span> <h1> of this season</h1>
            </div>
            <div className="sides">
              <img src={left} alt="" />
              <img src={right} alt="" />
            </div>
        </div>
        <div className="cards">
          {
            Cards.map((s)=>{

              return <div className="card">
                <img src={s.img} alt="" />
                <h1 className='nomi'>{s.name}</h1>
                <p>{s.turi}</p>
                <h5>{s.score}</h5>
              </div>
            })
          }

        </div>
      </div>
    </div>
  )
}

export default Hero
