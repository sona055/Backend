import { useNavigate } from "react-router-dom"

const About = () => {
const navigate=useNavigate()

  return (
    <>
    <h1>About page</h1>
     <div  className="flex gap-10 ">
     <button className="bg-blue-500 rounded p-2" onClick={()=>navigate("/Contact")}>next</button> 
    <button className="bg-blue-500 rounded p-2" onClick={()=>navigate('/')}>back</button>
  </div>  </>
  )
}

export default About