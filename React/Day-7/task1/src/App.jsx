import { useState } from "react"
const App = () => {
  const [fruit,setFruit]=useState("")
  const [arr,setArr]=useState(["Apple", "Mango", "Banana"])
 const handleChange=(e)=>{
   setFruit(e.target.value)
// setFruit("")
  } 
  const handleClick=()=>{
    setArr((p)=>[...p,fruit])
  } 
  return (
    <>
    <input type="text" name="fruit" onChange={handleChange} value={fruit} placeholder="enter text" />
      <button onClick={handleClick} >add</button>
     {arr.map((e,i)=>(
      <div key={i} >{e}</div>
    ) )}
    </>
  )
}
export default App