import NavBar from './Components/NavBar'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Collection from './pages/Collection'
import About from './pages/About'
import Login from './pages/Login'
import Orders from './pages/Orders'
import Product from './pages/Product'
import Cart from './pages/Cart'
import PlaceOrder from './pages/PlaceOrder'
import Footer from './Components/Footer'

import {Routes, Route} from 'react-router-dom'
import SearchBar from './Components/SearchBar'
import {ToastContainer, toast} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'



function App() {

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">

      <ToastContainer/>

<NavBar/>
<SearchBar/>
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/collection" element={<Collection/>} />
  <Route path="/about" element={<About/>} />
  <Route path="/login" element={<Login />} />
   <Route path="/orders" element={<Orders />} />
  <Route path="/product/:productId" element={<Product />} />
  <Route path="/cart" element={< Cart/>} />
  <Route path="/place-order" element={< PlaceOrder/>} />
</Routes>
<Footer/>
    </div>
  )
}

export default App
