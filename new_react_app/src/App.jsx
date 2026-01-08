import React, { useState } from 'react'

const App = () => {
  const [a, setA] = useState(20)
  const changeA = () => {
    setA(30)
  }
  return (
    <div className="h-100 w-100  flex items-center justify-center bg-slate-400">
      <h1>value of a is {a}</h1>
      <button onClick={() => setA(a + 1)}>Increment</button>
      <button onClick={changeA}>change to B</button>
    </div>
  )
}

export default App