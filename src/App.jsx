
import { Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import { Home } from './pages/Home'
import { Error } from './pages/Error'
import { AllProducts } from './pages/AllProducts'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { ProductsCategory } from './pages/ProductsCategory'
import { ProductDetails } from './pages/ProductDetails'
import { Cart } from './pages/Cart'

function App() {

  return (
   <div>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/products/all' element={<AllProducts />} />
      <Route path='/product/:id' element={<ProductDetails />} />
      <Route path='/products/:category' element={<ProductsCategory />} />
      <Route path='/cart' element={<Cart />} />
      <Route path='*' element={<Error />} />
    </Routes>
   </div>
  )
}

export default App
