import React, { createContext, useState } from 'react'
import UseContextChild from './UseContextChild'


export const dataContext = createContext()

function USeContextHook() {
    const [usernmae, setUsername] = useState("vivin")
    const [course, setCourse] = useState("React")
    // 
  return (
    <dataContext.Provider  value={{usernmae,course,setCourse,setUsername}}>
    <div>
        <h4>{usernmae}</h4>
        <h4>{course}</h4>
      <UseContextChild />
    </div>
    </dataContext.Provider>
  )
}

export default USeContextHook
