import { useState } from 'react'

const App = () => {
const [title, settitle] = useState('');
const [details, setdetails] = useState('');
const [task,setTask]=useState([]); 

  const submitHandler = (e) => {
    e.preventDefault();  
    
    const copyTask=[...task];
    copyTask.push({title,details}) 
    setTask(copyTask) 
    settitle('');
    setdetails('')  
  } 
  const deletenotes =(idx)=>{
   const copyTask=[...task];
   copyTask.splice(idx,1)
   setTask(copyTask)
  }
  return (
    <div className='h-screen lg:flex bg-black text-white'>

      <form onSubmit={(e) => {
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2 p-10 flex-col items-start'>
        <h1 className='text-4xl mb-2 font-bold'>Add Notes</h1>
        <input
          type="text"
          placeholder='Enter Notes '
          className='px-5 w-full font-medium py-2 border-2 outline-none rounded ' 
          value={title} 
          onChange={(e)=>{
            settitle(e.target.value); 
          }}
        />

        <textarea
          type="text"
          className='px-5 w-full font-medium h-32 py-2 flex items-start flex-row border-2 outline-none  rounded '
          placeholder='Write Details here' 
          value={details}  
          onChange={(e)=>{
            setdetails(e.target.value);
          }}
        />

        <button
          className='bg-white active:scale-95 font-medium w-full outline-none  text-black px-5 py-2 rounded'
        >
          Add Note
        </button>

      </form>
      <div className='lg:w-1/2 lg:border-l-2  p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto'>
         { task.map(function(e,idx){ 
             return <div key={idx} className='h-52 p-3 text-xl w-40 text-black rounded-xl bg-white' >   
             <div>
             <h3 className='  font-bold ' >{e.title}</h3>  
             
             <p> {e.details} </p>  
             </div> 
             <div>
              <button  
              onClick={(idx)=>{
            deletenotes(idx);
              }} 
                className='  cursor-pointer active:scale-95 w-full bg-red-600 text-white font-bold  mt-15   rounded-2xl p-2 ' > Delete </button> </div>  
             </div> 

            
         } )}   
        </div>
      </div>
    </div>
  )
}

export default App 

