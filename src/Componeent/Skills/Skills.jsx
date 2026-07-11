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

// New work-stack skills — placeholder logos for now.
// Replace these files in src/assets with your real PNGs (keep the same filenames).
import Nextjs from '../../assets/nextjs.png'
import Postgresql from '../../assets/postgresql.png'
import Redux from '../../assets/redux.png'
import Tailwind from '../../assets/tailwind.png'
import Express from '../../assets/express.png'
import Stripe from '../../assets/stripe.png'
import Webhooks from '../../assets/webhooks.png'
import Shadcn from '../../assets/shadcn.png'
import Postman from '../../assets/postman.png'
import Sentry from '../../assets/sentry.png'
import Claude from '../../assets/claude.png'
import Codex from '../../assets/codex.svg'
const Skills = () => {
  return (
    
    <div className='smain'>
        <div className="heading">
        <h1>Skills</h1>
      </div>
    <div className='skills'>
  {/* Languages */}
  <div className="logodiv">
    <img src={JavaScript} alt="JavaScript" />
    <label>JavaScript</label>
  </div>
  {/* Frontend */}
  <div className="logodiv">
    <img src={Reacti} alt="React" />
    <label>React</label>
  </div>
  <div className="logodiv">
    <img src={Nextjs} alt="Next.js" className="dark-icon" />
    <label>Next.js</label>
  </div>
  <div className="logodiv">
    <img src={Redux} alt="Redux Toolkit" />
    <label>Redux</label>
  </div>
  <div className="logodiv">
    <img src={Tailwind} alt="Tailwind CSS" />
    <label>Tailwind</label>
  </div>
  <div className="logodiv">
    <img src={Shadcn} alt="shadcn/ui" />
    <label>shadcn/ui</label>
  </div>
  <div className="logodiv">
    <img src={HTML5} alt="HTML5" />
    <label>HTML5</label>
  </div>
  <div className="logodiv">
    <img src={CSS3} alt="CSS3" />
    <label>CSS3</label>
  </div>
  {/* Backend */}
  <div className="logodiv">
    <img src={Nodejs} alt="Node.js" />
    <label>Node.js</label>
  </div>
  <div className="logodiv">
    <img src={Express} alt="Express" />
    <label>Express</label>
  </div>
  <div className="logodiv">
    <img src={websocket} alt="WebSockets" />
    <label>Websockets</label>
  </div>
  <div className="logodiv">
    <img src={Webhooks} alt="Webhooks" />
    <label>Webhooks</label>
  </div>
  {/* Databases */}
  <div className="logodiv">
    <img src={MongoDB} alt="MongoDB" />
    <label>MongoDB</label>
  </div>
  <div className="logodiv">
    <img src={Postgresql} alt="PostgreSQL" />
    <label>PostgreSQL</label>
  </div>
  {/* Integrations & monitoring */}
  <div className="logodiv">
    <img src={Stripe} alt="Stripe" />
    <label>Stripe</label>
  </div>
  <div className="logodiv">
    <img src={Sentry} alt="Sentry" className="brighten" />
    <label>Sentry</label>
  </div>
  {/* Tools */}
  <div className="logodiv">
    <img src={Git} alt="Git" />
    <label>Git</label>
  </div>
  <div className="logodiv">
    <img src={GitHub} alt="GitHub" />
    <label>GitHub</label>
  </div>
  <div className="logodiv">
    <img src={Postman} alt="Postman" />
    <label>Postman</label>
  </div>
  <div className="logodiv">
    <img src={vs} alt="VS Code" />
    <label>VS Code</label>
  </div>
  {/* AI tools */}
  <div className="logodiv">
    <img src={Claude} alt="Claude" />
    <label>Claude</label>
  </div>
  <div className="logodiv">
    <img src={Codex} alt="Codex" />
    <label>Codex</label>
  </div>
  {/* Core languages */}
  <div className="logodiv">
    <img src={Cpp} alt="C++" />
    <label>C++</label>
  </div>
  <div className="logodiv">
    <img src={C} alt="C" />
    <label>C</label>
  </div>

</div>
</div>
  )
}

export default Skills
