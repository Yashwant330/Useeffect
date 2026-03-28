import React, { useEffect, useState } from 'react'
import Home from './Component/Home'
import About from './Component/About'
import { useRef } from 'react'
import axios from 'axios'
const App = () => {
  let[toggle,setToggle]=useState(false)

      let[users,setUsers]=useState([])
  let[count,setCount]=useState(0)
   console.log('Users->',users)

 

  let divRef=useRef({})




// API calling

   let fetchData = async () => {
    let res = await axios.get('https://dummyjson.com/users')
 
    setUsers(res.data.users)
   }
   


useEffect(()=>{
setUsers(   fetchData())
},[])


  return (
    <div ref={divRef}>
      <h1>APP</h1>
      {toggle?<Home/>:<About/>}

      <button onClick={()=>setToggle((prev)=>!prev)}>Change</button>
      <button onClick={()=>setCount(count+1)}>Increment</button>
  
  <div>

  {
    users.map(elem=><h1>{elem.firstName}</h1>)
  }

  </div>
    </div>

    
  )
}

export default App
