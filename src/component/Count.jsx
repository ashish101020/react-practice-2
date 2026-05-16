import React from 'react'

function Count({ title, count }) {
    console.log(`Rengering ${title}` );
    
  return (
    <div>
        {title}: {count}
    </div>
  )
}

export default React.memo(Count)