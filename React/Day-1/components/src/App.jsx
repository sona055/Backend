
import Welcome from './assets/Component'
import Footer from './Pages/Footer'
import Navbar from './Pages/Navbar'
import Students from './Pages/students'
import fav from '/favicon.svg'
const App = () => {
  return (
<>
<div style={{textAlign:"center",background:"pink",padding:"175px"}}>
  <div style={{color:"White"}}>
<Navbar /></div>
<Welcome/>
<img src={fav} alt="" />
<Students/>
<Footer/>


</div>
</>
  )
}
export default App