import React from 'react'
import { Outlet, useNavigate , Link } from 'react-router-dom';
import styles from '../css/Layout.module.css'


function Layout() {

    const Navigate = useNavigate();
    const currentUser = JSON.parse(localStorage.getItem('currentUser'))

    const handleLogout = () => {
      localStorage.removeItem('currentUser')
      Navigate('/login')
      window.location.reload()
    }


  return (
    <div>
      <header className={styles.header}>
        <h3 className={styles.heading}>WheelWorld</h3>
        <nav className={styles.nav}>
          <ul>
            <li><Link to='/'>Home</Link></li>
            <li><Link to='/about'>About</Link></li>
            <li><Link to='/cars'>cars</Link></li>

          {currentUser ? (
            <>
            {/* <li className={styles.user}>Welcome, {currentUser.name}</li> */}
            <li>
              { <button onClick={handleLogout} className={styles.logout}>Logout</button> }
              
            </li>
            </>
          ) : (
            <>
            <li><Link to='/login'>Login</Link></li>
            <li><Link to='/register'>Register</Link></li>
            </>
          )}

          </ul>
        </nav>
      </header>
      <Outlet/>
    </div>
  )
}

export default Layout
