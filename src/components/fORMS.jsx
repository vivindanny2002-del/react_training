import React, { useState } from 'react'
import Swal from 'sweetalert2';

function Forms() {
    const [details, seDetails] = useState({})

    function handleChange(e){
        console.log(e);
        
        if(e.target.name=="isAgree"){
             seDetails({...details,[e.target.name]:e.target.checked})
        }
        else{
        seDetails({...details,[e.target.name]:e.target.value})
        }
    }

    function handleSubmit(e){
        e.preventDefault()  // To stop reloading 
        
        // let isConfirm = window.confirm("Do you want to submit?")
        // console.log(isConfirm);
        // let name = prompt("Enter ur id to submit")
        // console.log(name);
        
        // if(details.isAgree){
        //     console.log(details);
        //     alert("saved")
        // }
        // else{
        //     alert("You must agree the terms")
        // }
       Swal.fire({
  title: "Do you want to save the changes?",
//   showDenyButton: true,
  showCancelButton: true,
  confirmButtonText: "Save",
  denyButtonText: `Don't save`
}).then((result) => {
  /* Read more about isConfirmed, isDenied below */
  if (result.isConfirmed) 
    {
        console.log(details
            
        )
        Swal.fire("Saved!", "", "success");}
  else if (result.isDenied) Swal.fire("Changes are not saved", "", "info");
});
        
    }

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type='text' name='username' onChange={handleChange}></input>
            <input type='text' name='mail' onChange={handleChange}>
            </input>
            <select name='lang' onChange={handleChange}>
                <option>Tamil</option>
                <option>English</option>
                <option>Hindi</option>
            </select>

            <input type='radio' name='gender' onChange={handleChange} value="male"></input>
            <label>Male</label>
             <input type='radio' name='gender' onChange={handleChange} value="female"></input>
            <label>Female</label>
             <input type='radio' name='gender' onChange={handleChange} value="others"></input>
            <label>Others</label>

            <input type='checkbox' name='isAgree' onChange={handleChange}></input>
            <label>Agree the terms </label>
            <button>Submit</button>

        </form>
      
    </div>
  )
}

export default Forms
