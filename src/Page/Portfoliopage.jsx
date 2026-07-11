import React from 'react'
import Navabar from '../Componeent/Navabar/Navabar'
import Detail from '../Componeent/Detail/Detail'
import About from '../Componeent/Navabar/About/About'
import Experience from '../Componeent/Experience/Experience'
import Skills from '../Componeent/Skills/Skills'
import Projects from '../Componeent/Projects/Projects'
import './Portfoliopage.css'

const Portfoliopage = () => {
  return (
    <div className='portfoliopage'>
      <div className="components">
      <Navabar/>
      <section id='home'>
         <Detail/>
      </section>
     
      {/* <About/> */}
      <section id='experience'>
         <Experience/>
      </section>
      <section id='skills'>
      <Skills/>
      </section>
       <section id='projects'>
      <Projects/>
      </section>
    </div>
    </div>
  )
}

export default Portfoliopage
