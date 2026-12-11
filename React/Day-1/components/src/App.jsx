
import Welcome from './assets/Component'
import Footer from './Pages/Footer'
import Navbar from './Pages/Navbar'
import Students from './Pages/students'
const App = () => {
  return (
<>
<div style={{textAlign:"center"}}>
<Navbar/>
<Welcome/>

<Students/>
<Footer/>

</div>
</>
  )
}

export default App