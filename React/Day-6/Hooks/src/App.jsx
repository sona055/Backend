import { useState } from "react";
const App = () => {
 const [count, setCount] = useState(0);
 const hanndleIncrement=()=>{
  setCount(count+1)
 }

 const handleDecrement=()=>{
  setCount(count-1)
 }
 const handleReset=()=>{
  setCount(0)
 }
  return (
    <>
    <div className="p-50">
    <div className="flex justify-center" > 
    <h1 className="flex justify-center  px-30 font-bold m-3 border-1 w-4 h-8">{count}</h1>
     </div> <div className="flex gap-3 justify-center  h-12">
      <button className="bg-blue-300 rounded-2xl shadow-2xl p-3 " onClick={hanndleIncrement}>Increment</button>
      <button className="bg-blue-300 rounded-2xl shadow-2xl p-3 "onClick={handleDecrement}>Decrement</button>
      <button className="bg-green-300 rounded-2xl shadow-2xl p-3 " onClick={handleReset}>Reset</button>
     </div> 
    </div>
    </>
  )
}

export default App