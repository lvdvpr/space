import { Route, Routes, useNavigate } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import TradeList from './pages/trade/TradeList'
import TradeDetail from './pages/trade/TradeDetail'
import { useEffect, useState } from 'react'
import { getCsrfToken } from './utils/csrf'


function App() {
  const [authStatus, setAuthStatus] = useState('checking')
  const [nickname, setNickname] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    // 로그인 상태를 처음 확인할 때만 /me를 호출한다.
    if (authStatus !== 'checking') return

    // 이미 보낸 요청의 결과를 화면에 반영할지 결정하는 것
    let ignore = false  

    async function checkLogin() {
      try {
        const response = await fetch('/api/auth/me')

        if (ignore) return

        if (response.ok) {
          const user = await response.json()
          if (ignore) return

          setNickname(user.nickname)
          setAuthStatus('loggedIn')
        } else if (response.status === 401) {
          setNickname('')
          setAuthStatus('loggedOut')
          navigate('/')
        } else {
          setAuthStatus('error')
        }
      } catch {
        if (!ignore) {
          setAuthStatus('error')
        }
      }
    }

    if (authStatus === 'checking') {
      checkLogin()
    }
    
    return () => {
      ignore = true
    }
  }, [authStatus]) 

  function handleLoginSuccess() {
    setAuthStatus('checking')
  }

  async function handleLogout() {
    try {
      const token = await getCsrfToken()
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'X-XSRF-TOKEN': token,
        },
      })

      if (response.status !== 204) {
        alert('로그아웃하지 못했습니다. 다시 시도해주세요.')
        return
      }

      setAuthStatus('loggedOut')
      navigate('/')
    } catch {
      alert('로그아웃 요청 중 오류가 발생했습니다.')
    }
  }

  return (
    <>
      <Header authStatus={authStatus} nickname={nickname} onLogout={handleLogout}/>

      <div className="app_content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/trades" element={<TradeList />} />
          <Route path="/trades/:id" element={<TradeDetail />} />
        </Routes>
      </div>

      <Footer />
    </>
  )
}

export default App
