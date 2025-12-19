import React from 'react'
import "./Footer.css"
import categories from './Baza'
const Footer = () => {
  return (
    <div className='footer'>
     <div className="main">
         <h1>New items</h1>
      <div className="categories">
        {
            categories.map((s)=>{
                return <a href="">{s.name}</a>
            })
        }
      </div>
     </div>
    </div>
  )
}

export default Footer
