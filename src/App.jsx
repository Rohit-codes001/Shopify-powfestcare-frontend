import React from 'react'
import Home from './Pages/Home'
import Headerbar from './Components/Headerbar'
import Navbar from './Components/Navbar'
import { Route , Routes } from 'react-router-dom'
import Shop from './Pages/Shop'
import Searchbar from './Components/Searchbar'
import ProductPreview from './Components/ProductPreview'
import 'react-toastify/dist/ReactToastify.css';
import Subscribe from './Components/Subscribe'
import { ToastContainer, toast } from 'react-toastify';
import Cart from './Pages/Cart'
import PlaceOrder from './Pages/PlaceOrder'
import Myorder from './Pages/Myorder'
import Footer from './Components/Footer'
import Contact from './Pages/Contact'
import Abaut from './Pages/Abaut'


export default function App() {
  return (
    <div>
      <ToastContainer/>
     <Headerbar/>
    
      <Navbar/>
      <Searchbar/>
     <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/shop' element={<Shop/>} />
      <Route path='/proudctpreview/:productId' element={<ProductPreview/>}/>
      <Route path='/orders' element={<Myorder/>} />
      <Route path='/about' element={<Abaut/>} />
      <Route path='/contact' element={<Contact/>} />
    
      <Route path='/cart' element={<Cart/>} />
      <Route path='/place-order' element={<PlaceOrder/>}/>
      <Route path='/myorders' element={<Myorder/>} />
     </Routes>
     <Subscribe/>
     <Footer/>
    </div>
  )
}
