import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import  './Login.css'
import { getCsrfToken } from '../utils/csrf'

function Login({ onLoginSuccess }) {
  const [userId, setUserId] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const navigate = useNavigate()
  
  async function handleLogin(event) {
    event.preventDefault()

    if (isSubmitting) return

    setErrorMessage('')
    setIsSubmitting(true)

  try {
    const token = await getCsrfToken()
    const loginData = new URLSearchParams()
    loginData.set('userId', userId)
    loginData.set('password', password)

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'X-XSRF-TOKEN': token,
      },
      body: loginData,
    })

    if(response.status === 204) {
      onLoginSuccess()
      navigate('/')
      return
    }

    if(response.status === 401) {
      setErrorMessage('아이디 또는 비밀번호를 확인해주세요.')
      return
    }

    if (response.status === 403) {
      setErrorMessage('요청을 확인할 수 없습니다. 새로고침 후 다시 시도해주세요')
      return
    }

    setErrorMessage('로그인 요청을 처리하지 못했습니다.')
  } catch {
    setErrorMessage('로그인 요청 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.')
  } finally {
    setIsSubmitting(false)
  }
}

  return (
    <main className="login_page">
      <section className="login_container">
        <div className="login_heading">
          <h1>로그인</h1>
        </div>

        <form className="login_form" onSubmit={handleLogin}>
          <div className="login_form_group">
            <div className="login_input_box">
              <input id="userId" name="userId" type="text" value={userId} onChange={(event) => setUserId(event.target.value)} minLength={5} maxLength={20} placeholder="아이디" required />
            </div>
            <p className="login_helper">5자 이상 20자 이하로 입력해 주세요.</p>
          </div>

          <div className="login_form_group">
            <div className="login_input_box">
              <input id="password" name="password" value={password} onChange={(event) => setPassword(event.target.value)} type="password" minLength={8} maxLength={100} placeholder="비밀번호" required />
            </div>
          </div>

          {errorMessage && <p className='login_helper'>{errorMessage}</p>}
          <button className="login_submit" type="submit" disabled={isSubmitting}>로그인</button>
        </form>
        
          <p className="login_signup_link">
            SPACE 회원이 아니신가요? <a href="/signup">회원가입</a>
          </p>       
      </section>
    </main>
  )
}

export default Login
