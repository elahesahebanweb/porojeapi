import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './tailwind.css'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import CartPage from './pages/CartPage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import Layout from './components/Layout'

function App() {
  return (
    <BrowserRouter>
      <Layout>

        < Routes >

          <Route path='/' element={<HomePage />} />
          <Route path='/cart' element={<CartPage />} />
          <Route path='/*' element={<NotFoundPage />} />
          <Route path='/product/:id' element={<ProductDetailsPage />} />


        </Routes >
      </Layout>

    </BrowserRouter>


  )
}
export default App



