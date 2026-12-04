import React, { useState } from 'react'

const Usestate = () => {


    const [mark1,setMark1]=useState(0)
    const [mark2,setMark2]=useState(0)
    const [total,setTotal]=useState(0)

    const [name,setName]=useState('guest')
    const [isdark,setIsdark]=useState(false)

    const [counter,setCounter]=useState(0)


    const [para,setPara]=useState('')

    function changeMyName(e){
        console.log(e);
        setName(e.target.value)
        
    }


  return (
    <div style={{backgroundColor:isdark?"grey":"wheat"}}>

        <p>{name}</p>


        <input name='username' placeholder="entr name" onChange={changeMyName}/>


<input type='text' name='para' value={para} placeholder='write your review'

onChange={(e)=>setPara(e.target.value)}

/>

<p>{para}</p>
<p>{para.length}</p>
<p>{para.toUpperCase()}</p>


<button
onClick={()=>setCounter(c=>c+1)}
>+</button>
<p>{counter}</p>

<button
onClick={()=>setCounter(c=>c-1)}
>-</button>


<button
onClick={()=>setCounter(0)}
>reset</button>


        <button
        onClick={()=>setIsdark(true)}
        >change theme</button>
   <button
        onClick={()=>setIsdark(!isdark)}
        >switch theme</button>



<input type='number' name='mark1' value={mark1}

onChange={(event)=>setMark1(Number(event.target.value))} />

<input type='number' name='mark2' value={mark2}

onChange={(event)=>setMark2(Number(event.target.value))} />


<h1>total is {mark1+mark2}</h1>

<button onClick={()=>setTotal(mark1+mark2)}>find total</button>

<p>{total > 0 && total}</p>
      
    </div>
  )
}

export default Usestate
