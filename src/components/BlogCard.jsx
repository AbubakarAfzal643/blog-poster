import React from 'react'

function BlogCard  ({post})   {
  return (
    <div className='bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition'>
        <img src={post.image} alt={post.title} className='w-full h-40 object-cover' />
        <div className='p-4'>
         <h2 className='text-xl font-bold'>{post.title}</h2>
         <p className='text-sm text-gray-500'> {new Date(post.date).toDateString()}</p>
         <p className="mt-2 text-gray-700">{post.description}</p>
         <span className='inline-block mt-2 text-xs px-2 py-1 bg-yellow-200 text-yellow-700 rounded'>
            {post.category}
         </span>
        </div>
    </div>
  )
}
export default BlogCard
