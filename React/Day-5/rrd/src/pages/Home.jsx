import { useNavigate } from "react-router-dom"

const Home = () => {
    const navigate=useNavigate()

  return (
    <>
      <h1 >Home page</h1>
      <div  className="flex gap-10 " >
      <button className="bg-blue-500 rounded p-2" onClick={()=>navigate("/About")}>Next</button>
      <button className="bg-blue-500 rounded p-2" onClick={()=>navigate('/Contact')}>Back</button>
   </div> </>
  )
}

export default Home
