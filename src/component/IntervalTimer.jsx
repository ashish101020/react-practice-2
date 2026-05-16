import React, { useState, useEffect } from "react";

function IntervalTimer() {
  const [count, setCount] = useState(0);
  let minute = Math.floor(count / 60);
  let second = count % 60;
  let hour = Math.floor(minute / 60);
  let day = Math.floor(hour / 24);

  useEffect(() => {
    let interval = setInterval(() => {
      setCount(prevCount => prevCount + 1);
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);
  return <div>{day} days, {hour % 24} hours, {minute % 60} minutes, {second} seconds</div>;
}

export default IntervalTimer;
