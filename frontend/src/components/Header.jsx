import { Link } from 'react-router-dom'
import './Header.css'

function Header({ authStatus, nickname, onLogout }) {
    let authMenu = null

    if (authStatus === 'loggedIn') {
        authMenu = (
            <>
                <span>{nickname}님</span>
                <button type="button" onClick={onLogout}>로그아웃</button>
            </>
        )
    } else if (authStatus === 'loggedOut') {
        authMenu = (
            <>
                <Link to="/login">로그인</Link>
                <Link to="/signup">회원가입</Link>
            </>
        )
    } else if (authStatus === 'error') {
        authMenu = <span>로그인 상태를 확인하지 못했어요.</span>
    }

    return (
        <header className="header">
            <nav className="nav">
                <div className="site_title">
                    <Link to="/">SPACE</Link>
                </div>
                <form className="header_search" onSubmit={(event) => event.preventDefault()}>
                    <input
                        type="search"
                        name="keyword"
                        placeholder="검색어를 입력하세요"
                    />
                    <button type="submit">
                        <svg viewBox="0 0 24 24">
                            <circle cx="11" cy="11" r="7" />
                            <path d="m16 16 5 5" />
                        </svg>
                    </button>
                </form>
                <div className="nav_actions">
                    {authMenu}
                </div>
            </nav>
        </header>
    )
}

export default Header
