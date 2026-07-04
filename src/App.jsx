import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";

// Pages


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home/>}  />
        <Route path="/about" element={<About/>} />
        
      </Routes>
      <Footer/>
    </>
  );
}

export default App;