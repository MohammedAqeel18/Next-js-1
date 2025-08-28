import { useState,useEffect } from "react";

export default function Users(){

    const [user,setuser]= useState([])
    const[ loading,setLoading]= useState(true)

    useEffect(()=> {
      
        fetch("https://jsonplaceholder.typicode.com/users")

        .then(res=>res.json())
        .then(data=> {
          
         setuser(data)
         setLoading(false)   
        })
    },[])

    if (loading) return <p> Loading .. .. .. </p>

    return(
        <div>
        <ul>
          {user.map((user,index)=> (
        <li key={index}>
       Name :  {user.name} |
        Location :  {user.address.city} | 
        Email: {user.email}
            
        </li>
          ))} 
            </ul>    
        </div>
    )
}
