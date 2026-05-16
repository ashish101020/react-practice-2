import React from 'react'

const CounterFunc = () => {
    const [count, setCount] = React.useState(0);
    React.useEffect(()=>{
        document.title = `You clicked ${count} times`
    })
  return (
    <>
    <h1>{count}</h1>
    <button onClick={()=>{setCount(prev => prev + 1)}}>Add</button>
    </>
  )
}

export default CounterFunc