import React from 'react'
import { Outlet , Navigate} from 'react-router-dom'

function PublicRoutes() {

    const currentUser = JSON.parse(localStorage.getItem('currentUser'))

    return !currentUser? <Outlet/> : <Navigate to='/'/>
}

export default PublicRoutes
