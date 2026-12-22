import { useState } from "react"
const App = () => {
  const [show,setShow]=useState(false)
  return (
    <>
<div className="flex gap-2 p-7">
    <input className="border-1" type={show?"text":"password"} />
   
      <button className="bg-blue-400 rounded-2xl px-4"  onClick={()=>setShow(!show)}  >{show ? "Hide" : "Show"} </button> 
 </div></> )
}

export default App