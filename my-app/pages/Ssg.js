 export async function getStaticProps(){
    console.log ("data fetched at build time")

    const data={
        message : "This is SSG",
        time : new Date().toISOString()
    };

    return {
        props:{
            data
        }
    };

 }

 export default function SSGPage({data}){
    return(
        <div className="bg-green-200 p-4 shadow-md max-w-md mx-auto mt-10">
            <h3 className="text-blue-600 font-bold text-2xl text-center ">  Static Side Generation</h3>
            <h4 className="text-black font-bold bg-red-500 p-4 text-1xl rounded  mt-5 mb-5"> Message: {data.message}</h4>
            <h2 className="text-black font-bold bg-blue-500 p-4 text-1xl rounded mt-5 mb-5">Time : {data.time}</h2>

            <p className="text-blue-600 font-bold text-center text-1.5xl"> Page will not load because this is SSG</p>
        </div>
    )
 }