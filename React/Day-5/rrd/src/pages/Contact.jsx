import { useNavigate } from "react-router-dom"

const Contact = () => {
    const navigate=useNavigate()

  return (
    <>
    <h1 className="flex ">Contact page</h1>
    <div className="flex gap-10 ">
      <button className="bg-blue-500 rounded p-3" onClick={()=>navigate('/')}>Home page</button>
      <button className="bg-blue-500 rounded p-3" onClick={()=>navigate(-1)}>back</button>
   </div> </>
  )
}

export default Contact