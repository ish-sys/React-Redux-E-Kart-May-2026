import './App.css'
import Footer from './Components/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Wishlist from './Pages/Wishlist'
import Cart from './Pages/Cart'
import View from './Pages/View'

function App() {

  return (
    <>
        <Routes>
          <Route path='' element={<Home/>}/>
          <Route path='wishlist' element={<Wishlist/>}/>
          <Route path='cart' element={<Cart/>}/>
          <Route path='view/:id' element={<View/>}/>
          <Route path='/*' element={<Home/>}/>
        </Routes>
      <Footer/>
    </>
  )
}

export default App
