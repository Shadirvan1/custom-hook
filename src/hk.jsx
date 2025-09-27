import  { useState,useEffect } from "react"; 
import axios from 'axios';
export default function useFecth(url){
const [data,setData]=useState([])

useEffect(()=>{
axios.get(url)
.then((res)=>setData(res.data))
.catch((err) => console.error("Error fetching data:", err));

},[url])
return data ;
    
}
