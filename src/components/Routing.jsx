import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Usestate from './UseStateComp'


function Routing() {
    let nav = useNavigate()

    const [data, setData] = useState({
      name:"vivin",
      mail:"vivin@gmail.com"
    })

    function handleNavigate(){
        nav("/basic")
            }
            
            
            function handleNavigate(){
              nav("/product")
              // nav("/useparams",{state:data})
            }
  return (
    <div>
      <h1>Routing page</h1>
      <Link to="/usestate">
      <button>usestate</button>
      </Link>
      <button onClick={handleNavigate}>basic</button>
     <button onClick={handleNavigate}>Product</button>
     <Link to="/useparams/123">
     <button >use params</button>
     </Link>
     <Link to="/useparams" state={data}>
     useparams
     </Link>
     <link to="/fromtask"></link>
     <button onClick={handleNavigate}>task</button>

    </div>
  )    
}

export default Routing
