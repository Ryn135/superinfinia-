import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Shop from "./pages/Shop"
import Custom from "./pages/Custom"
import Footer from "./components/Footer"
import SubNavbar from "./components/SubNavbar"
import Catalog from "./pages/Catalog"
import Carrito from "./pages/Carrito"
// import SubNavbar2 from "./components/SubNavBar2"


function App() {
  return (
    
    <Router>
      <Navbar />
      <SubNavbar  />
      {/* <SubNavbar2 /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/custom" element={<Custom />} />
        <Route path="/productos" element={<Catalog />} />
        <Route path="/carrito" element={<Carrito />} />
      </Routes>
      <Shop />  
      <Footer />
    </Router>
  )
}

export default App