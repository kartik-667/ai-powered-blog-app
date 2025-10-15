import React from 'react'
import {assets} from '../assets/assets.js'
import { useNavigate } from 'react-router-dom'
function Navbar() {
    const navigate=useNavigate()


  return (
    <div className='flex justify-between flex-row py-5 mx-8 '>
        <img onClick={()=> navigate("/")}  src={assets.logo} alt="logo-image" className='w-32 cursor-pointer' />
        <div className='bg-blue-300 flex gap-2 p-2 rounded-md hover:scale-110 transition-all cursor-pointer'>

        <button onClick={()=> navigate("/login")} type='button' className=' transition-all  '>Login</button>
        <img src={assets.arrow} alt="arrow" className='w-3 text-black-100' />
        </div>

    </div>
  )
}

export default Navbar
