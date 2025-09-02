import React from 'react'

function Card({post}){
  return (
    <div className='mb-[40px]'>
        <div className='text-[18px] font-bold mb-[5px]'>{post.title}</div>
        <p className='text-[14px] mb-[2px]'>By <span className='italic'>{post.author}</span> on <span className='font-bold underline'>{post.category}</span></p>
        <p className='text-[14px] mb-[15px]'>Posted On <span>{post.date}</span></p>
        <p>{post.content}</p>
        <div className='flex gap-x-[7px] mt-[8px] flex-wrap'>
           {
              post.tags.map((tag,i)=>(<span className='max-w-max text-[12px] cursor-pointer underline text-blue-600 font-semibold' key={i}>#{tag}</span>))
           }
        </div>


    </div>
  )
}

export default Card