import React, { useCallback, useState } from 'react'
import Title from './Title'
import Count from './Count'
import Button from './Button'

function ParentComponent() {
    const [age, setAge] = useState(25);
    const [salary, setSalary] = useState(25000);

    const incrementAge = useCallback(() => {
        setAge(preAge => preAge + 1);
    }, []);
    const incrementSalary = useCallback(() => {
        setSalary(preSalary => preSalary + 1000);
    }, []);
  return (
    <div>
        <Title/>
        <Count title='Age' count={age}/>
        <Button handleClick={incrementAge}>Increment Age</Button>
        <Count title='Salary' count={salary}/>
        <Button handleClick={incrementSalary}>Increment Salary</Button>
    </div>
  )
}

export default ParentComponent;