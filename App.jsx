
import React from 'react'
import {BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom'
import Home from './components/Home'
import AddProduct from './components/AddProduct'
const App = () => {
  return (
   <>
   <Router>
    <nav className='bg-gray-400 shadow-lg'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <ul className='flex space-x-6 py-4'>
        <li>
        <Link to="/" className='text-white hover:text-gray-600'>Home</Link> 
        </li>
        
        
        
        <li>
        <Link to="/addproduct" className='text-white hover:text-gray-600'>AddProduct</Link>
        </li>
         </ul>
         </div>
          </nav>
          <Routes>
            <Route path='/'element={<Home/>} />
          
            <Route path='/Addproduct'element={<AddProduct/>} />
             </Routes>
             </Router>
       </>
  )
}

export default App