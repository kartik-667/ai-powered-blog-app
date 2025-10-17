import React from 'react'
import { assets } from '../assets/assets'
function Header() {
  return (
    <div className='mx-8 relative'>
        <div className='text-center mt-20 mb-8 w-full'>
            <div className='flex gap-4 items-center justify-center px-6 py-1.5 mb-4 border border-primary/40 bg-primary/10 rounded-full text-sm text-primary bg-blue-100  '>
                <p>New: AI feature integrated</p>
                <img src={assets.star_icon} alt="" className='w-2.5' />
            </div>

            <h1 className='text-5xl text-gray-700'>Your own <span className='text-blue-500'>blogging</span><br /> platform.</h1>

            <p className='text-xl m-auto text-gray-500 my-6'>Welcome to your personal journal. Don't hold back—this is the space to think out loud and write without judgment. Your story, whatever its length, begins right here.</p>

            <form className='flex justify-between border rounded border-gray-300 bg-white overflow-hidden ' >
                <input className='outline-none w-full pl-4 ' type="text" name="" id="" placeholder='search for blogs..' required />
                <button type='button' className='text-white bg-blue-500 px-8 py-2 m-1.5 rounded cursor-pointer hover:scale-105 transition-all'>Search</button>
            </form>

        </div>
        <img src={assets.gradientBackground} alt="" className='absolute -top-50 -z-1 opacity-50' />
      
    </div>
  )
}

export default Header
