import React from 'react'
import {blog_data} from '../assets/assets'
import { useNavigate } from 'react-router-dom'

function BlogCard({blog}) {
    const {description,image,category,_id,title}=blog
    const navigate=useNavigate()
    // const data=blog_data[0]
  return (
    <div onClick={()=> navigate(`/blog/${_id}`)} className='main  border-black h-72 w-80 p-1 flex flex-col gap-1 cursor-pointer shadow-md hover:scale-105 transition '>
        <div className='image '>
            <img className='relative object-cover   ' src={image} alt="image-goes-here" />
        </div>
        <div className='desc flex flex-col  overflow-hidden '>
            <span className='mb-4 mt-2'>{category}</span>
            <div>
                <h1>{title} </h1>
                <h2 dangerouslySetInnerHTML={{__html:description.slice(0,80)}}>{}</h2>
            </div>
        </div>
      
    </div>
  )
}

export default BlogCard
