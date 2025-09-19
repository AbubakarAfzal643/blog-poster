import React from 'react'

const Header = ({title}) => {
  return (
    <div>
      <header className='bg-yellow-500 text-white py-4 shadow-md'>
        <h1 className='text-center text-3xl font-bold'>{title}</h1>
      </header>
    </div>
  )
}

export default Header
