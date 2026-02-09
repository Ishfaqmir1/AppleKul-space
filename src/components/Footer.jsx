import React from 'react'
import logo from "../assets/logo.png";
function Footer() {
  return (
    <div>
      <div>

        <div className='bg-gray-800 text-white text-center p-4 mb-10 flex flex-col items-center'>
            <div className=''><img className='w-30 h-auto ' src={logo} alt="logo" /></div>
            <p className='text-xl mb-5'>AppleKul™ Space</p>
            
          <p>&copy; 2026 AppleKul Technologies. All rights reserved.</p>
        </div>

      </div>
    </div>
  )
}

export default Footer
