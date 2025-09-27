import React from "react";
import { useParams } from "react-router-dom";
import useFetch from "./hk";
import { useNavigate } from "react-router-dom";
export default function details(){
const {userId} = useParams();
const user = useFetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
const navigate =useNavigate()


const goback =()=>{
    navigate ('/')
}

    return(

<div>


    <p>user id id :{user.id}</p>
    <p>user id id :{user.name}</p>
    <p>user id id :{user.email}</p>
    <button onClick={goback}>go home</button>
</div>
      
    )
}