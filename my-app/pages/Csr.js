import { useState,useEffect } from "react";

export default function CSRPage(){
    const [joke,setJoke] = useState ([])

    useEffect(()=> {
        async function fetchJoke(){
        const res = await fetch ("https://api.chucknorris.io/jokes/random")
        const data = await res.json()
        setJoke(data.value)
        }
        fetchJoke()
 
   },[])


   return(
    <div className="bg-green-200 shadow-md max-w-md mx-auto p-4 mt-10"> 
        <h3 className="font-bold text-red-600 text-2xl text-center"> This is a CSR Page</h3>
        <p className="font-bold text-1xl text-center mt-5 bg-yellow-200 p-4"> his joke was loaded on the **client side** after the page rendered:</p>
        <h3 className="bg-blue-400 p-4 text-center mt-5 font-bold"> {joke}</h3>
    </div>
   )
}