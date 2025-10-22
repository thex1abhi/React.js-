import React, { useEffect, useState } from "react";
import axios from 'axios' 
import Card from "./components/Cards"
const App = () => {

  const [Userdata, setUserdata] = useState([])
  const [index, setIndex] = useState(1);



  const getdata = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`)
    setUserdata(response.data);
  }

  useEffect(function () {
    getdata()
  }, [index])


  let printuserdata = <h3 className=" absolute top-1/2 left-1/2 -translate-x-1/2 -translate-x-1/2 text-gray-400 text-xs font-bold " > "Loading Data"</h3>

  if (Userdata.length > 0) {
    printuserdata = Userdata.map(function (elem, idx) {

      return <div key={idx} >
       <Card  elem={elem}  />
      </div>
    })
  }

  return (
    <>   <div className="h-screen" >

      <div className="flex h-[82%] flex-wrap gap-4   justify-center " >
        {printuserdata}
      </div>

      <div className=" flex   justify-center items-center gap-5 " >
        <button 
        style={{ opacity : index==1?0.5:1 }}
          onClick={() => { 
            if(index>1){
              setIndex(index - 1); 
               setUserdata([])
            }
     
          }}
          className="bg-amber-500  cursor-pointer text-black rounded p-2   text-semibold " >Previous
        </button>
        <div className="   text-xl bold  " > Page {index}</div > 
        <button 
          onClick={() => { 
              setUserdata([])
            setIndex(index + 1) 
            
          }}
          className="bg-amber-500 cursor-pointer text-black rounded p-2 text-semibold  " >Next</button>
      </div>

    </div>

    </>
  )
};




export default App;
