import React from 'react'
import './Navabar.css'
import {Link } from "react-scroll";
import name_icon from '../../assets/name_icon.png'
const Navabar = () => {
  return (
    <div className='navbar'>
      
        <div className="left">
          <a href=""><img src={name_icon} alt="" /></a> 
        </div>
        <div className="right">
           <Link
        to="home"
        spy={true}       // tracks the active section
        smooth={true}    // smooth scrolling
        offset={-50}     // optional: adjust for navbar height
        duration={500}   // scroll duration in ms
        // class applied when section is active
      >
       Home
      </Link>

         <Link
        to="experience"
        spy={true}
        smooth={true}
        offset={-50}
        duration={500}
      >
        Experience
      </Link>

         <Link
        to="skills"
        spy={true}       // tracks the active section
        smooth={true}    // smooth scrolling
        offset={-50}     // optional: adjust for navbar height
        duration={500}   // scroll duration in ms
         // class applied when section is active
      >
        Skills
      </Link>

         <Link
        to="projects"
        spy={true}
        smooth={true}
        offset={-50}
        duration={500}
      >
        Projects
      </Link>
      {/* <Link to="contact" smooth={true} offset={-50} duration={500}>
        Contact
      </Link> */}
      </div>
    </div>
  )
}

export default Navabar
