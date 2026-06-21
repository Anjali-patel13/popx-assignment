
import {useEffect, useState} from 'react'

const UseEffect = () => {
    let [update, setUpdate]=useState(0);
    useEffect(()=>{
       // alert("1st variation always render")
        //alert("2nd variation render on reload")
        alert("3rd variation data dependency")
    },[update]);
  return (
    <>
    <h1> use effect</h1>
    <h2>{update}</h2>
    <button onClick={()=>setUpdate(update +1)}>update the state</button>
    
    
    </>
  )
}

export default UseEffect