import React, { useState } from 'react'
import link2 from '../../assets/link2.png'
import url from '../../assets/link4-removebg-preview.png'
import nav_logo from '../../assets/nav_logo.png'
import code from '../../assets/code4.png'
import streamify from '../../assets/streamify2.png'
import './Projects.css'
const Projects = () => {
  const[showdet,setshowdet]=useState([false,false,false]);
  const handleclick = (i) => {
  setshowdet((prev) => {
    const newState = [...prev];
    newState[i] = !newState[i]; // toggle only this index
    return newState;
  });
};
  return (
    <div className='projectsmain'>
        <div className="heading">
        <h1>Projects</h1>
      </div>
        <div className="projects">
        <div className="projectcard" onClick={()=>{handleclick(0)}}>
             <div className="project-logo">
    <img src={code} />
  </div>
  <div className="project-details">
    <h3 className="project-name">Code&Compete</h3>
    <div className="tech-stack">
      <button>React</button>
      <button>Node.js</button>
      <button>Express</button>
      <button>MongoDB</button>
      <button>WebSockets</button>
      <button>Judge0 </button>

    </div>
   
  </div>
 
    <a  onClick={(e) => e.stopPropagation()}  href="https://github.com/Shiva496208/Code-Compete"><button><img src={url} alt="" className='url'/></button></a>
        </div>
         <div className={`project-extra${showdet[0]?"open":""}`}>
    <p className="tagline">
      A real-time multiplayer coding game where developers compete live.
    </p>
    <ul className="points">
      <li>Built with <strong>React, Node.js, and Express</strong></li>
      <li>Real-time gameplay using <strong>WebSockets</strong></li>
      <li>Code execution powered by <strong>Judge0 API</strong></li>
      <li>Interactive leaderboard and live progress tracking</li>
      <li>MongoDB for user data and match results</li>
    </ul>
  </div>
         <div className="projectcard"  onClick={()=>{handleclick(1)}}>
             <div className="project-logo">
    <img src={nav_logo}  />
  </div>
  <div className="project-details">
    <h3 className="project-name">EduStream</h3>
    <div className="tech-stack">
      <button>React</button>
      <button>Node.js</button>
      <button>Express</button>
      <button>MongoDB</button>
      <button>AI</button>
      <button>Youtube API</button>
    </div>
  </div>
    <a onClick={(e) => e.stopPropagation()}href="https://github.com/Shiva496208/Edustream"><button><img src={url} alt="" className='url'/></button></a>
        </div> 
         <div className={`project-extra${showdet[1]?"open":""}`}>
    <p className="tagline">
   Learn with videos, get AI help, and take instant AI-generated quizzes.
</p>
<ul className="points">
  <li>Built with <strong>MERN stack (MongoDB, Express, React, Node.js)</strong></li>
  <li>Interactive doubt resolution using <strong>AI chatbot integration</strong></li>
  <li>Real-time quiz generation powered by <strong>DeepSeek API</strong></li>
  <li>Seamless video streaming and learning experience</li>
  <li>Integrated <strong>YouTube API</strong> to fetch and display educational content</li>
</ul>

  </div>
         <div className="projectcard"  onClick={()=>{handleclick(2)}}>
             <div className="project-logo">
    <img src={streamify}  />
  </div>
  <div className="project-details">
    <h3 className="project-name">Streamify</h3>
    <div className="tech-stack">
      <button>React</button>
     
      <button>FireBase</button>
      <button>TMDB API</button>
    </div>
  </div>
  <a  onClick={(e) => e.stopPropagation()} href="https://github.com/Shiva496208/Streamify"><button><img src={url} alt="" className='url'/></button></a>
        </div> 
        <div className={`project-extra${showdet[2]?"open":""}`}>
   <p className="tagline">
  A  platform to discover, search, and stream movies and TV shows by categories.
</p>
<ul className="points">
  <li>Built with <strong>React</strong> for a responsive and dynamic frontend</li>
  <li>User authentication and data storage handled with <strong>Firebase</strong></li>
  <li>Movie and TV show data fetched using <strong>TMDb API</strong></li>
  <li>Browse content by categories like <strong>Trending, Top Picks, and More</strong></li>
  <li>Search functionality for quick access to movies and shows</li>
</ul>

  </div>
  
      </div>
    </div>
  )
}

export default Projects
