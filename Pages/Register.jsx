import React from 'react'
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import styles from '../src/css/Register.module.css'
import Button from '../src/css/Button'

function Register() {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const Navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('users')) || []

    const existingUser = users.find(user => user.email === email)
    if (existingUser) {
      alert('User with this email already exists!')
      return
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password
    }

    users.push(newUser)

    localStorage.setItem('users', JSON.stringify(users))

    localStorage.setItem('currentUser', JSON.stringify(newUser))

    Navigate('/')
    window.location.reload()
  }


  return (

    <div className={styles.container}>
      <div>
        <img src="../../images/display.png" alt="" className={styles.image} />
      </div>

      <div className={styles.formContainer}>
        <form onSubmit={handleSubmit} className={styles.form}>

          <h1>WheelWorld</h1>

          <label htmlFor="name">Name</label>
          <input type="text" id='name' value={name} required onChange={e => setName(e.target.value)} placeholder='name' />

          <label htmlFor="email">Email</label>
          <input type="email" id='email' value={email} required onChange={e => setEmail(e.target.value)} placeholder='xyz@gmail.com'/>

          <label htmlFor="password">Password</label>
          <input type="password" id='password' value={password} required onChange={e => setPassword(e.target.value)} placeholder='password'/>

          <Button type='submit' name='REGISTER'></Button>
          <p>OR</p>
          <Link to="/login" ><Button name='LOGIN HERE'></Button></Link>

        </form>
      </div>
    </div>



  )
}

export default Register
