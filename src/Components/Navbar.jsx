import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../../Pages/Home'
import About from '../../Pages/About'
import Cars from '../../Pages/Cars'
import Login from '../../Pages/Login'
import Register from '../../Pages/Register'
import NotFound from '../../Pages/NotFound'
import ProtectedRoutes from './ProtectedRoutes'
import PublicRoutes from './PublicRoutes'
import Layout from './Layout'
import CarDetails from '../../Pages/CarDetails'


function Navbar() {
  return (
    <div>
        <Routes>
            <Route element={<ProtectedRoutes/>}>
                <Route element={<Layout/>}>
                    <Route path='/' element={<Home/>}></Route>
                    <Route path='/about' element={<About/>}></Route>
                    <Route path='/cars' element={<Cars/>}></Route>
                    <Route path="/car/:id" element={<CarDetails />} />
                </Route>
            </Route>
             <Route element={<PublicRoutes/>}>
                    <Route path='/login' element={<Login/>}></Route>
                    <Route path='/register' element={<Register/>}></Route>
                    <Route path='*' element={<NotFound/>}></Route>
                </Route>
        </Routes>
        
    </div>
  )
}

export default Navbar
