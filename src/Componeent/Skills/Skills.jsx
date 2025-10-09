import React from 'react'
import './Skills.css'
import C from '../../assets/C.png';
import Cpp from '../../assets/Cpp.png';
import CSS3 from '../../assets/CSS3.png';


import Github from '../../assets/Github.png'
import HTML5 from '../../assets/HTML5.png'
import MongoDB from '../../assets/MongoDB.png'
import Nodejs from '../../assets/Nodejs.png'
import Reacti from '../../assets/Reacti.png'
import GitHub from '../../assets/Github.png'
import JavaScript from '../../assets/JavaScript.png'
import Git from '../../assets/Git.png'
import websocket from '../../assets/websocket.png'

import vs from '../../assets/vs.png'
const Skills = () => {
  return (
    
    <div className='smain'>
        <div className="heading">
        <h1>Skills</h1>
      </div>
    <div className='skills'>
  <div className="logodiv">
    <img src={C} alt="C" />
    <label>C</label>
  </div>
  <div className="logodiv">
    <img src={Cpp} alt="C++" />
    <label>C++</label>
  </div>
  <div className="logodiv">
    <img src={HTML5} alt="HTML5" />
    <label>HTML5</label>
  </div>
  <div className="logodiv">
    <img src={CSS3} alt="CSS3" />
    <label>CSS3</label>
  </div>
  <div className="logodiv">
    <img src={JavaScript} alt="Node.js" />
    <label>JavaScript</label>
  </div>
  <div className="logodiv">
    <img src={Reacti} alt="React" />
    <label>React</label>
  </div>
   <div className="logodiv">
    <img src={Nodejs} alt="Node.js" />
    <label>Node.js</label>
  </div>
  <div className="logodiv">
    <img src={MongoDB} alt="MongoDB" />
    <label>MongoDB</label>
  </div>
   <div className="logodiv">
    <img src={websocket} alt="GitHub" />
    <label>Websockets</label>
  </div>
  <div className="logodiv">
    <img src={vs} alt="VS Code" />
    <label>VS Code</label>
  </div>
   <div className="logodiv">
    <img src={Git} alt="GitHub" />
    <label>Git</label>
  </div>
  <div className="logodiv">
    <img src={GitHub} alt="GitHub" />
    <label>GitHub</label>
  </div>
  
</div>
</div>
  )
}

export default Skills
