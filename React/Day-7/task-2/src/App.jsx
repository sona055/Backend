import { useState } from "react";

const App = () => {
  const [add,setAdd]=useState(0)
  const [numbers, setNumbers] = useState([10, 20, 30, 40, 50]);
  const [editId,setEditId]=useState(null)
  const handleChange=(e)=>{
setAdd(e.target.value)
  }
  
  const handleClick=()=>{
    setNumbers((p)=>[...p,add])
    setAdd("")
  }
  const handleEdit=(value,id)=>{
setAdd(value)
setEditId(id)

  }
  const handleUpdate=()=>{
    setNumbers((p)=>[...p].map((e,i)=>(i==editId?add:e)))

    setEditId(null)
    setAdd("")
  }
  const handleIncrease=(i)=>{
setNumbers(p=>[...p].reduce((value,id)=>i==id?value+10:value)) 
  }
  return (
    <>
      <input type="Number" onChange={handleChange}  value={add}/>
{editId==null?<button onClick={handleClick}>add</button>:<button onClick={handleUpdate}>update</button>}

{numbers.map((e,i)=><div key={i}>
{e}
<button onClick={()=>handleEdit(e,i)}>edit</button>
<button onClick={()=>handleIncrease(i)}>increase</button>
</div>
)}

    </>
  )
}

export default App