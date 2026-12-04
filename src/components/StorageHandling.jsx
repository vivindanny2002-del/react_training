import React from 'react'
import Cookies from 'js-cookie'

function StorageHandling() {
    function handleStorage(){
        localStorage.setItem("username","vivin")
        localStorage.setItem("userID","12345")
        sessionStorage.setItem("id","1234")
    }

    function handleCookie(){
        Cookies.set("userId","1234",{expires:10})
        alert("accepted")

    }
  return (
    <div>
      <button onClick={handleStorage}>Save</button>
      <button onClick={handleCookie}>accept cookies</button>
    </div>
  )
}

export default StorageHandling
