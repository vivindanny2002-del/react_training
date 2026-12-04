import React, { useReducer } from 'react'

function reducer(state,action){
    console.log(action);
    
    switch(action.type){
        case "INC":
            return {count:state.count + action.input}
        case "DEC":
            return {count:state.count - 1}
        case "RESET":
            return {count:0}

    }
}

function UseReducerHook() {
    // state management hook. but it manages complex states
    // 

    const [state, dispatch] = useReducer(reducer,{count:0})

  return (
    <div>
        <h1>{state.count}</h1>
      <button onClick={() => dispatch({type:"INC", input:4})}>INC</button>
       <button  onClick={() => dispatch({type:"DEC"})}>DEC</button>
        <button  onClick={() => dispatch({type:"RESET"})}>RESET</button>
    </div>
  )
}

export default UseReducerHook
