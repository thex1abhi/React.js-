import { useState } from 'react' 
 import axios from 'axios'
import './App.css'
import { useEffect } from 'react';

function App() {
    
  // const [product,error,loading]  =  customreactquery('/api/products')  
 
    const [product, setProduct] = useState([]); 
    const [error, seterror] = useState(false); 
    const [loading, setLoading] = useState(false);
    const [search, setsearch] = useState('');
    
    useEffect(() => { 
      const controller=new AbortController()
      ;( async ()=>{ 
       try {  
        setLoading(true)
        seterror(false);
        const response = await axios.get('/api/products?search='+search,{ 
             signal :controller.signal 
        } ) 
          console.log(response.data);    
          setProduct(response.data) 
          setLoading(false)
       } catch (error) { 
        if(axios.isCancel(error)){
          console.log('Request Cancelled ',error.message)
          return ;
        }
        seterror(true) 
        setLoading(false)      
       } 
      } )()  

      //cleanup 
        return ()=>{
           controller.abort()
        }
     }, [search]); 
 
     //works same as line 64 and 65
    //  if(error){
    //  return  <h1>Something went wrong </h1>
    //  } 
    //  if(loading){
    //  return  <h1>Loading...</h1>   
    //  } 

     
  return ( 
   <>                           
   <h1>Chai pilo </h1>     
    <input type="text " placeholder=' Search ' 
     value={search}
     onChange={(e)=>{
      setsearch(e.target.value)
     }}
    />
   { loading && ( <h1>Loading ...</h1>)} 
   {error && ( <h1>Something went wrong..</h1> ) }
   <h2>Number of products are : {product.length}</h2> 
   </>
  )
}

export default App
 

const customreactquery =(urlPath)=>{ 

 
     return [product,error,loading];
}