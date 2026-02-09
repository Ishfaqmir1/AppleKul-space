import React from 'react'
import about from "../assets/about.png";
function About() {
  return (
   <section id='about' className='py-24 bg-gray-100'>
     <div>
        
      <div>

<div className=''>
    <img src={about} alt="" className='w-full h-fit ' />
</div>
<div className='text-xl bg-green-700 text-white flex flex-col items-center p-3'>
    <h2 className='text-4xl text-g'>About</h2>
    <h3>Making AgriTech sustainable" means supporting farmers and operators in the sector in optimizing agronomic practices. How do we manage to do this? By making innovative technologies accessible and easy to use, in order to achieve the environmental and economic sustainability goals required of agriculture.</h3>
</div>

      </div>
    </div>
   </section>
  )
}

export default About
