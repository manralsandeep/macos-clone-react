import React from 'react'
import './navbar.scss'
import Datetime from './Datetime'
const Navbar = () => {
   
  return (
      <nav>
          <div className="left">
              <div className="nav-icons"><img src="/nav-icons/apple.svg" alt="" /> </div>
               <div className="nav-items"><p>Sandeep Manral</p></div>
              <div className="nav-items"><p>File</p></div>
              <div className="nav-items"><p>Window</p></div>
              <div className="nav-items"><p>Terminal</p></div>
          </div> 
          <div className="right">
              <div className="nav-icons"><img src="/nav-icons/wifi.svg" alt="" /> </div> 
              <div className="nav-items">
                <Datetime/>
               </div>
          </div>
      </nav>
  )
}

export default Navbar
