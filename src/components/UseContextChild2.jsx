import React, { useContext } from 'react'
import { dataContext } from './USeContextHook'

function UseContextChild2() {
    const {usernmae,course,setCourse, setUsername} = useContext(dataContext)
    console.log(usernmae,course);
    
  return (
    <div>
      <h2>child 2</h2><h4>{usernmae}</h4>
      <button onClick={() => setUsername("Daniel")}>change username</button>
    </div>
  )
}

export default UseContextChild2
