import React, { useState } from 'react'
import {blogCategories} from '../assets/assets'
import BlogCard from './BlogCard'
import { blog_data } from '../assets/assets'
function Bloglist() {
  const [menuitem, setmenuitem] = useState("All")

  return (
    <div>
      
      <div className='flex gap-4 justify-center my-10 relative'>
        {blogCategories.map((ele)=>(
          <div key={ele} className={`relative hover:text-white bg-blue-400 rounded-lg transition-all p-3 ${menuitem===ele && "text-white"}`} ><button onClick={()=> setmenuitem(ele)}  type='button'>{ele}</button></div>

        ))}

      </div>
      <div className='flex flex-wrap gap-1 w-full justify-center gap-3'>
        {/* contains blog cards */}
        
        

        {/* filter return a new array so map on it */}
        {blog_data.filter((blog)=> menuitem==="All" ? true : blog.category===menuitem).map((blog)=>(
          <BlogCard key={blog._id} blog={blog}></BlogCard>
        )) }
        {/* {blog_data.map((blog)=>(
          <BlogCard blog={blog}></BlogCard>
        ))} */}
        
      </div>

      
    </div>
  )
}

export default Bloglist
