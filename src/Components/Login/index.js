import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = e => {
    e.preventDefault()

    if (username === 'admin' && password === 'password') {
      Cookies.set('jwt_token', 'dummy_jwt_token')
      navigate('/HomePage')
    } else {
      alert('Invalid Username or Password')
    }
  }

  return (
    <div className="login-container">
      <form onSubmit={handleLogin} className="login-card">
        <h1>Login</h1>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login