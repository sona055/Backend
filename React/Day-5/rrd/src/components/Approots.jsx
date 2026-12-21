import { Route,Routes, useNavigate } from "react-router-dom"
import Home from "../pages/Home"
import Contact from "../pages/Contact"
import About from "../pages/About"
const Approots = () => {

  return (
    <>
    <div>
    <Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
    </Routes>

    </div></>
  )
}

export default Approots