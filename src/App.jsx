import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import About from './Components/About'
import Gallery from './Components/Gallery'
import Contact from './Components/Contact'
import LoginForm from './Components/Login'
import RegistrationForm from './Components/Registration'
import Loader from './Components/Loader'
import ScrollToTop from './Components/ScrollToTop'
import FloatingContact from './Components/FloatingContact'

function App() {
  return(
    <>
    <Navbar />
    <Loader />
    <ScrollToTop />
    <FloatingContact />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/register" element={<RegistrationForm />} />
      <Route path="/login" element={<LoginForm />} />
    </Routes>
    </>
  )
}

export default App