import React, { useState } from 'react'

const Formtask = () => {
  return (
    <div>
         <select name='lang' onChange={handleChange}>
                <option>Tamil</option>
                <option>English</option>
                <option>Hindi</option>
            </select>


      
    </div>
  )
}

export default Formtask
