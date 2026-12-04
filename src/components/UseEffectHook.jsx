// import React, { useEffect, useState } from 'react'

// function UseEffectHook() {
//     // useEffect: it is used to manages the side effects. 
//     // syntax: useEffect(function,[])
//     //  [] => function inside the useEffect will run at initial rendering
//     // [states] => function will be runs at whenever the state gets updated
//     // without [] => function will be run at every rendering
//     // timer, api calling, 

//     const [num, setNum] = useState(0)
//     const [isClick, setIsClick] = useState(true)

//     useEffect(() => {
//         console.log("exceuting...");
//         setTimeout(() => {
//             setNum(num+1)
//         }, 1000);
        
        
//     },[num])


//   return (
//     <div>
//       <button onClick={() => setNum(num+1)}>count</button>
//       <button onClick={() => setIsClick(!isClick)}>click</button>
//       <h1>{num}</h1>
//       <h1>{isClick.toString()}</h1>
//     </div>
//   )
// }

// export default UseEffectHook
// // stop watch
// // live time difference
import React, { useState, useEffect } from 'react';

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // useEffect runs whenever 'isRunning' changes
  useEffect(() => {
    let interval = null;

    if (isRunning) {
      // Start counting up every 1000ms (1 second)
      interval = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds + 1);
      }, 1000);
    } else {
      // Clear the timer if paused
      clearInterval(interval);
    }

    // Cleanup function to prevent memory leaks
    return () => clearInterval(interval);
  }, [isRunning]);

  // Format total seconds into MM:SS
  const formatTime = () => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Reset handler
  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <div>
      <h2>React Stopwatch</h2>
      
      <h1>{formatTime()}</h1>

      <button onClick={() => setIsRunning(true)} disabled={isRunning}>
        Start
      </button>

      <button onClick={() => setIsRunning(false)} disabled={!isRunning}>
        Stop
      </button>

      <button onClick={handleReset}>
        Reset
      </button>
    </div>
  );
}

export default Stopwatch; 




