
import { Link, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Student from "./pages/Student";

const App = () => {
  return (
<div>
      <nav>
        <Link to="/Home">Home</Link>{" "}
        <Link to="/About">About</Link>{" "}
        <Link to="/Contact">Contact</Link>{" "}
        <Link to="/Student">Student</Link>
      </nav>

      <Routes>
        <Route path="/Home" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Student" element={<Student />} />
      </Routes>
</div>
  );
};

export default App;
