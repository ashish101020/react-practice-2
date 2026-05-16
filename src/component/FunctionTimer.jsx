import React, { useState, useEffect, useRef } from 'react'

function FunctionTimer() {
  const [count, setCount] = useState(0)
  const intervalRef = useRef()

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCount(prevCount => prevCount + 1)
    }, 1000)

    return () => {
      clearInterval(intervalRef.current)
    }
  }, [])

  const handleStopInterval = () => {
    clearInterval(intervalRef.current)
  }

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={handleStopInterval}>Stop</button>
    </div>
  )
}

export default FunctionTimer