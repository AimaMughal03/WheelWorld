import React, { useState } from 'react'
import { useNavigate , Link } from 'react-router-dom'
import styles from '../src/css/Login.module.css'
import Button from '../src/css/Button';

function Login() {


  const Navigate = useNavigate();
  const[email , setEmail] = useState('');
  const[password , setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('users')) || []

    const user = users.find(u => u.email === email && u.password === password)

    if(user)
    {
      localStorage.setItem('currentUser' , JSON.stringify(user))
      Navigate('/')
      window.location.reload()
    }
    else{
      alert('Invalid password or email')
    }
  }


  return (
    <div className={styles.container}>
      <div className={styles.formContainer}>
        <form onSubmit={handleSubmit} className={styles.form}>

          <h1>WheelWorld</h1>

          <label htmlFor="email">Email</label>
          <input type="email" id='email' value={email} onChange={e => setEmail(e.target.value)} required placeholder='xyz@gmail.com'/>

          <label htmlFor="password">Password</label>
          <input type="password" id='password' value={password} onChange={e => setPassword(e.target.value)}  required placeholder='password'/>

          <Button type='submit' name='LOGIN'></Button>
          <p>OR</p>
          <Link to="/register" ><Button name='REGISTER HERE'></Button></Link>

        </form>
      </div>

      <div>
        <img src="../../images/display.png" alt="" className={styles.image} />
      </div>
    </div>
  )
}

export default Login
 