import React from 'react'
import './nav.scss'
import DateTime from './datetime'


const Navbar = () => {
  return (
    <nav>
        <div className="left">
            <div className="apple-icon">
                <img src="./navbar-icons/apple.svg" alt="" />
            </div>

            <div className="nav-items">
                <p>Anikate Kanoo</p>
            </div>
            <div className="nav-items">
                <p>File</p>
            </div>
            <div className="nav-items">
                <p>Window</p>
            </div>
            <div className="nav-items">
                <p>Terminal</p>
            </div>
            
        </div>
        <div className="right">
            <div className="nav-icon">
                <img src="./navbar-icons/wifi.svg" alt="" />
            </div>
            <div className="nav-items"><p> <DateTime/> </p></div>
        </div>
    </nav>
    
  )
}

export default Navbar
