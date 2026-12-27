import { useState } from "react"

const App = () => {

  const [add,setAdd]=useState("")
  const [arr,setArr]=useState([])
  const [editId,setEditId]=useState(null)
  const handleChange=(e)=>{
    setAdd(e.target.value)
  }
  const handleAdd=(e)=>{
    if(add==="") return
setArr((p)=>[...p,add])
setAdd("")
  }

  const handleEdit=(value,index)=>{
setAdd(value)
setEditId(index)
  }
const handleUpdate=()=>{
  setArr((p)=>p.map((value,index)=>editId==index?add:e))

  setAdd("")
  setEditId(null)
}
const handleDelete=(i)=>{
  setArr((p)=>p.filter((id)=>i!==id))
}

  return (
    <>
      <input type="text" value={add} onChange={handleChange} placeholder="enter text"  />
    {editId==null?(<button onClick={handleAdd}>add</button>) :(<button onClick={handleUpdate}>Update</button>) }
    
    {arr.map((e,i)=>(
      <div key={i}>{e}
     <button onClick={()=>handleEdit(e,i)}>Edit</button>
     <button onClick={()=>handleDelete(i)}>Delete</button>
      </div>
    ))}
    
    
    </>
  
  )
}

export default App

// import { useState } from "react"
// const App = () => {
//     const [add,setAdd] = useState("")
//     const [arr,setArr]=useState([])
//     const handleChange=(e)=>{
//    setAdd(e.target.value)
//     }
//    return (
//     <>
//       <input type="text"  onChange={handleChange} value={add}/>
//       {add.map((e,i)=>(
//         <div key={i}>{add}</div>
       
//       ))} <p>hi</p>
//     </>
//   )
// }

// export default App