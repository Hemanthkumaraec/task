import { useState } from 'react'
import './App.css'

function App() {
  const [tab, setTab] = useState('login')
  const [showPass, setShowPass] = useState(false)
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [emailErr, setEmailErr] = useState('')
  const [passErr, setPassErr] = useState('')
  const [strength, setStrength] = useState('')

  function checkEmail(email) {
    if (email === '') {
      return 'Email is required'
    }
    if (!email.includes('@')) {
      return 'Email must contain @ symbol'
    }
    let parts = email.split('@')
    if (parts.length !== 2 || parts[1].length === 0) {
      return 'Invalid email format'
    }
    if (!parts[1].includes('.')) {
      return 'Email must contain a domain (e.g., .com)'
    }
    return ''
  }

  function getStrength(pass) {
    if (pass.length === 0) {
      return ''
    }
    
    let num = 0
    for (let i = 0; i < pass.length; i++) {
      if (pass[i] >= '0' && pass[i] <= '9') {
        num++
      }
    }
    
    let special = ['!', '@', '#', '$', '%', '&', '*']
    let specialCount = 0
    for (let i = 0; i < pass.length; i++) {
      if (special.includes(pass[i])) {
        specialCount++
      }
    }
    
    if (pass.length >= 8 && num >= 2 && specialCount >= 2) {
      return 'Strong'
    }
    
    if (pass.length >= 8 || num >= 1 || specialCount >= 1) {
      return 'Medium'
    }
    
    return 'Weak'
  }

  function checkPass(pass) {
    if (pass.length < 8) {
      return 'Password must be at least 8 characters long'
    }
    
    let num = 0
    for (let i = 0; i < pass.length; i++) {
      if (pass[i] >= '0' && pass[i] <= '9') {
        num++
      }
    }
    
    if (num < 2) {
      return 'Password must contain at least 2 numbers'
    }
    
    let special = ['!', '@', '#', '$', '%', '&', '*']
    let specialCount = 0
    for (let i = 0; i < pass.length; i++) {
      if (special.includes(pass[i])) {
        specialCount++
      }
    }
    
    if (specialCount < 2) {
      return 'Password must contain at least 2 special characters (!, @, #, $, %, &, *)'
    }
    
    return ''
  }

  function emailChange(e) {
    let val = e.target.value
    setEmail(val)
    if (val) {
      setEmailErr(checkEmail(val))
    } else {
      setEmailErr('')
    }
  }

  function passChange(e) {
    let val = e.target.value
    setPass(val)
    setStrength(getStrength(val))
    if (val) {
      setPassErr(checkPass(val))
    } else {
      setPassErr('')
      setStrength('')
    }
  }

  function submitForm(e) {
    e.preventDefault()
    let emailError = checkEmail(email)
    let passError = checkPass(pass)
    setEmailErr(emailError)
    setPassErr(passError)
    if (emailError === '' && passError === '') {
      alert('Form submitted successfully!')
    }
  }

  return (
    <div className="app-container">
      <div className="form-card">
        <h1 className="form-title">Nissi Software System</h1>
        
        <div className="tabs">
          <button 
            className={tab === 'login' ? 'tab active' : 'tab'}
            onClick={() => setTab('login')}
          >
            Login
          </button>
          <button 
            className={tab === 'register' ? 'tab active' : 'tab'}
            onClick={() => setTab('register')}
          >
            Register
          </button>
        </div>

        <form className="form" onSubmit={submitForm}>
          <div className="input-field">
            <div className="input-wrapper">
              <span className="input-icon">@</span>
              <input 
                type="text" 
                placeholder="Email Address" 
                className={
                  emailErr 
                    ? 'form-input error' 
                    : email && checkEmail(email) === '' 
                    ? 'form-input success' 
                    : 'form-input'
                }
                value={email}
                onChange={emailChange}
              />
            </div>
            {emailErr && <div className="error-message">{emailErr}</div>}
          </div>

          <div className="input-field">
            <div className="input-wrapper">
              <span className="input-icon">🔒</span>
              <input 
                type={showPass ? "text" : "password"} 
                placeholder="Password" 
                className={
                  passErr 
                    ? 'form-input error' 
                    : pass && checkPass(pass) === '' 
                    ? 'form-input success' 
                    : 'form-input'
                }
                value={pass}
                onChange={passChange}
              />
              <button 
                type="button"
                className="eye-btn"
                onClick={() => setShowPass(!showPass)}
              >
                👁
              </button>
            </div>
            {passErr && <div className="error-message">{passErr}</div>}
            {strength && !passErr && (
              <div className={`strength-message strength-${strength.toLowerCase()}`}>
                Password Strength: {strength}
              </div>
            )}
          </div>

          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <a href="#" className="forgot-password">Forgot password?</a>
          </div>

          <button type="submit" className="submit-btn">
            {tab === 'login' ? 'LOGIN' : 'REGISTER'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default App
