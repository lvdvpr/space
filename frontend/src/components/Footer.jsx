import { Link } from 'react-router-dom'
import './Footer.css'

const footerMenus = [
  {
    title: 'SPACE',
    links: [
      { label: '서비스 소개', to: '/about' },
      { label: '이용 방법', to: '/guide' },
      { label: '지역별 거래', to: '/regions' },
    ],
  },
  {
    title: '고객지원',
    links: [
      { label: '공지사항', to: '/notices' },
      { label: '자주 묻는 질문', to: '/faq' },
      { label: '문의하기', to: '/support' },
    ],
  },
  {
    title: '안전거래',
    links: [
      { label: '거래 가이드', to: '/safe-trade' },
      { label: '사기 예방', to: '/fraud-prevention' },
      { label: '신고센터', to: '/reports' },
    ],
  },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="footer_container">
        <div className="footer_main">
          <div className="footer_brand">
            <Link className="footer_logo" to="/">SPACE</Link>
            <p>가까운 이웃과 물건의 가치를 나누는<br />안전한 지역 기반 중고거래 공간입니다.</p>
          </div>

          <nav className="footer_menu">
            {footerMenus.map((menu) => (
              <div className="footer_menu_group" key={menu.title}>
                <h3>{menu.title}</h3>
                <ul>
                  {menu.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="footer_bottom">
          <p>© {new Date().getFullYear()} SPACE. All rights reserved.</p>
          <div className="footer_policy_links">
            <Link to="/terms">이용약관</Link>
            <Link to="/privacy">개인정보처리방침</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
