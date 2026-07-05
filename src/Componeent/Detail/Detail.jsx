import React, { useState,useEffect } from 'react'
import './Detail.css'
import phonecall from '../../assets/phone.png'
import email from '../../assets/mail1.png'
import location from '../../assets/location2.png'
import resume5 from '../../assets/x.png'
import coderprofile from '../../assets/coderprofile.png'
import linkedin from '../../assets/linkedin.png'
import leets from '../../assets/leets.png'
import GitHub from '../../assets/GitHub.png'
import insta from '../../assets/insta.png'
import profile from '../../assets/profile.png'
const Detail = () => {
  const [show,setshow]=useState(true);
 useEffect(() => {
    const interval = setInterval(() => {
      setshow(prev => !prev);
    }, 3000);
     return () => clearInterval(interval);
      },[]);
  // window.onload=setInterval(func,2000);
  return (
    <div className='main'>
    <div className='detail'>
      <div className="profile">
        <div className="pleft">
           
              <img src={profile} alt="" />
            
        </div>
        <div className="pright">
            <div className='up'><h2>Shiva Kumar</h2></div>
            <div className='down'><h4>I am into  </h4>
            {show?<h4 className='animate'>Full-Stack Development</h4>: <h4 className='animate'>Software Development</h4>}</div>
        </div>
      </div>
  <div className="info">
  {/* <div className="info-item">
    <img src={coderprofile} alt="" />
    <span className='info-text'>My Tay Ward, Ho Chi Minh City, Viet Nam</span>
  </div> */}
  <div className="info-item">
    <img src={location} alt="" />
    <span className='info-text'>Baijnath,Himachal Pradesh,India</span>
  </div>
  <div className="info-item">
    <img src={phonecall} alt="" />
    <span className='info-text'>+91 8219033328</span>
  </div>
  <div className="info-item">
    <img src={email} alt="" />
    <span className='info-text'>kumar.shivainbox@gmail.com</span>
  </div>
    <div className="info-item">
    <img   src={resume5} alt="" />
     <span className='info-text'><a href="https://drive.google.com/file/d/1brSvkrbiYw6lknxTJ6VAr-gLeVctGKNi/view">Get Resume</a></span>
  </div>
</div>
    <div className="socials">
        <div className="icon-text">
            <img src={linkedin} alt="" className='sociallogo' />
            <span className='social-text'><a href="https://www.linkedin.com/in/shiva-kumar-4a1a1b252/">Linkedin</a></span>
        </div>
                <div className="icon-text">
            <img src={GitHub} alt="" className='sociallogo' />
            <span className='social-text'><a href="https://github.com/Shiva496208">Git Hub</a></span>
        </div>
               
                <div className="icon-text">
            <img src={leets} alt="" className='sociallogo' />
            <span className='social-text'><a href="https://leetcode.com/u/Shiva_kumar24/">Leet Code</a></span>
        </div>
         <div className="icon-text">
            <img src={insta} alt="" className='sociallogo' />
            <span className='social-text'><a href="https://www.instagram.com/shiva_424_?igsh=MXFycGhpODVsNG1oYw==">Instagram</a></span>
        </div>
        
    </div>
    </div>
    </div>
  )
}

export default Detail
