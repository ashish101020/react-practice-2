import React, { useMemo, useState } from 'react'

function CounterMemo() {
    const [counterOne, setcounterOne] = useState(0);
    const [counterTwo, setcounterTwo] = useState(0);

    const incrementOne = () => {
        setcounterOne(counterOne + 1);
    }
    const incrementTwo = () => {
        setcounterTwo(counterTwo + 1);
    }
    const isEven = useMemo(() => {
        let i = 0;
        while(i < 200000000) i++;
        return counterOne % 2 === 0;
    }, [counterOne])
  return (
    <div>
        <h1>{isEven ? 'Even' : 'Odd'}</h1>
        <button onClick={incrementOne}>Increment One - {counterOne}</button>
        <button onClick={incrementTwo}>Increment Two - {counterTwo}</button>
    </div>
  )
}

export default CounterMemo