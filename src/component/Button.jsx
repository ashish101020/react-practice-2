import React from 'react'

function Button({handleClick, children}) {
    console.log(`Rendering ${children} Button`);
    
  return (
    <button onClick={handleClick}>{children}</button>
  )
}

export default React.memo(Button)