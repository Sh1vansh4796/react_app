import React, { useState } from 'react'

const App2 = () => {
    const [username, setUsername] = React.useState("Hello World");
    const submitdetails = (e) => {
        e.preventDefault();
        console.log(username)
        setUsername("");
    }
  return (
    <div className ="h-100 w-100  flex items-center justify-center bg-blue-400">
        <form onSubmit={(e) => submitdetails(e)} className='bg-white p-6 rounded shadow-md flex'>
            <input value = {username} onChange = {(e)=> setUsername(e.target.value)}
            type="text" placeholder="Enter something" className='px-4 py-2 rounded mr-2 bg-amber-200' />
            <button className='bg-blue-500 text-white px-4 py-2 rounded'>Change</button>
        </form>
    </div>
  )
}

export default App2