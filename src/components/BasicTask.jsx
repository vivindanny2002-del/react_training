import React from "react";
import Cookies from "js-cookie";
 

const courses=[
 {
    id:1,
    title:"React Fundamental",
    isPublished:true,
    instructor:{name:"Aadhi",experience:5},
    topics:["JSX","Components","props","Hooks"],   
 }  , 
 {
    id:2,
    title:"Advanced Java",
    isPublished:false,
    instructor:{name:"kavi",experience:8},
    topics:["JSX","Components","props","Hooks"],

 },
 {
    id:3,
    title:"basic Java",
    isPublished:true,
    instructor:{name:"vivin",experience:10},
    topics:["mmg","Components","props","Hooks"],

 }
];

function CourseList(){
    return(
        <div>
            {
                courses.map((course)=>(
                    <li key={course.id}>{course.title}</li>
            ))}


{localStorage.getItem("username")}
<p>{sessionStorage.getItem("id")}</p>
<p>{Cookies.get("userId")}</p>
            </div>


        
    )
}

 export default CourseList


    
