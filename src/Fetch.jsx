import useFetch from "./hk";
import { Outlet,useNavigate } from "react-router-dom";

export default function Fetch(){
const data =useFetch("https://jsonplaceholder.typicode.com/users")
    
const navigate = useNavigate()

const godetails=(id)=>{
navigate(`details/${id}`)

}

return(
    <>
{
    data.length >0 ?(
        data.map((res)=>(
        <p key={res.id}onClick={()=>{godetails(res.id)}} 
        on
        
        >{res.name}</p>

        ))
    ):(
        <p>loading......</p>
    )

}


<div>
<p>
</p>


</div>
    </>
)
}