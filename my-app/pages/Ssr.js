export async function getServerSideProps(){
 
    const data= {
        message: " This is a SSR Page",
        time:new Date().toISOString()
    }

  return {
    props: {
        data
    }
  }
}

export default function SSRPage({data}){
    return(
        <div className="shadow-md bg-yellow-200 justify-center max-w-md mx-auto p-4 mt-10">
            <h1 className=" font-bold text-blue-600 text-center text-2xl mb-5"> Server Side Rendering</h1>
        <h4 className="bg-blue-300 p-4 font-bold text-1xl"> Message :{data.message}</h4>
        <h3 className="bg-green-300 p-4 font-bold text-1xl mt-5"> Time : {data.time}</h3>
        <p className="text-blue-600 text-center font-bold text-1.5xl mt-5"> This Page will load because this is a SSR Page</p>    
        </div>
    )
}