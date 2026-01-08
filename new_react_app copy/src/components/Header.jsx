import React from 'react'

const Header = () => {
  return (
    <div className='py-10 px-5 fill-violet-400 bg-emerald-400 flex justify-between items-center'>
        <h2>Classroom</h2>
        <div className='flex gap-10'>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="/product">Product</a>
        </div>
    </div>
  )
}

export default Header