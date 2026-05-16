import React from 'react'

function Title() {
    console.log('Rengering Title');
    
  return (
    <div>useCallBack Hook</div>
  )
}

export default React.memo(Title)