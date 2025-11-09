import { BrowserRouter, Route, Routes } from 'react-router-dom'
//  import { useState } from 'react'

import Layout from './Layout/Layout'

import CustomersList from './Pages/Customers/CustomersList'
import ProductsList from './Pages/Products/ProductsList'



function App() {
  

  return (
    <>
    <BrowserRouter>
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route path="customerslist" element={<CustomersList />} />
      <Route path="productsList" element={<ProductsList />} />
      
    </Route>
  </Routes>
</BrowserRouter>

    
    </>
  )
}

export default App
