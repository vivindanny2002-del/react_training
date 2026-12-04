import React from 'react'
import { useLocation, useParams } from 'react-router-dom'

function UseparamsHook() {
    let {id} = useParams()
    let location = useLocation()
    console.log(location);
    
  return (
    <div>
      <h1>{id}</h1>
      <h2>{location.state.name}</h2>
    </div>
  )
}

export default UseparamsHook
