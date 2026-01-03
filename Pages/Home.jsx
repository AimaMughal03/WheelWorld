import React from 'react'
import styles from '../src/css/Home.module.css'
import Button from '../src/css/Button'
import { Link } from 'react-router-dom'


function Home() {

  const currentUser = JSON.parse(localStorage.getItem('currentUser'))

  return (
    <div >
     <div className={styles.image}>
      <img src="../../images/image3.jpg" alt="" />

      <div className={styles.text}>
        <h2 className={styles.user}>Welcome, {currentUser.name}</h2>
        <h1>Find Your Perfect Car,<br />Easily & Securely</h1>
        <p>New cars | Verified sellers | Easy process</p>
        <Link to="/cars"><Button name="Explore Collection"   ></Button></Link>
        
      </div>
      </div>

      <div className={styles.trust}>
        <div className={styles.box}>
          <img src="../../images/tick.png" alt="" />
          <h3>Verified Cars</h3>
        </div>
        <div className={styles.box}>
          <img src="../../images/document.png" alt="" />
          <h3>Easy Documentation</h3>
        </div>
        <div className={styles.box}>
          <img src="../../images/lock.png" alt="" />
          <h3>Secure Payments</h3>
        </div>
        <div className={styles.box}>
          <img src="../../images/customer-support.png" alt="" />
          <h3>Customer Support</h3>
        </div>                
      </div>

      <div className={styles.brands}>
        <h1>Our Featured  Brands</h1>
        <div className={styles.carBrands}>
          <div>
            <img src="../../images/toyota.png" alt="" />
            <h3>Toyota</h3>
          </div>
          <div>
            <img src="../../images/Teasla.png" alt="" />
            <h3>Tesla</h3>
          </div>          
          <div>
            <img src="../../images/mercedes.png" alt="" />
            <h3>Mercedes</h3>
          </div>
          <div>
            <img src="../../images/jetour.png" alt="" />
            <h3>Jetour</h3>
          </div>
          <div>
            <img src="../../images/hyundai.png" alt="" />
            <h3>Hyundai</h3>
          </div>
          <div>
            <img src="../../images/honda.png" alt="" />
            <h3>Honda</h3>
          </div>
          <div>
            <img src="../../images/bmw.png" alt="" />
            <h3>BMW</h3>
          </div> 
          <div>
            <img src="../../images/audi.png" alt="" />
            <h3>Audi</h3>
          </div>
          <div>
            <img src="../../images/porche.png" alt="" />
            <h3>Porsche</h3>
          </div>                                       
        </div>
      </div>
    </div>
  )
}

export default Home
