import React from 'react'

const  SearchBar  = ({searchTerm , setSeachTerm}) => {
  return (
    <div className="text-center mt-4">
      <input 
      type="text"
      value={searchTerm}
      onChange={(e) => setSeachTerm(e.target.value)}
      placeholder="Search post by title ... " 
      className='px-4 py-2 border rounded w-1/2' />
    </div>
  )
}

export default SearchBar
