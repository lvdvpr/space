import { Link } from 'react-router-dom'
import { homeMenus } from '../data/homeMenus'
import TradeList from './trade/TradeList'
import './Common.css'

const salePosts = [
  { id: 1, badge: 'NEW', title: '깨끗하게 사용한 노트북 판매합니다', price: '450,000원', region: '역삼동', icon: '💻', color: '#e8f0ff' },
  { id: 2, badge: '인기', title: '원목 사이드 테이블', price: '35,000원', region: '서초동', icon: '🪑', color: '#f6eee7' },
  { id: 3, badge: '급처', title: '무선 청소기 구성품 포함', price: '80,000원', region: '잠실동', icon: '🧹', color: '#e9f7f1' },
  { id: 4, badge: '미개봉', title: '캠핑 테이블과 의자 세트', price: '120,000원', region: '성수동', icon: '🏕️', color: '#edf3df' },
  { id: 5, badge: '예약중', title: '게임기 본체와 타이틀 일괄', price: '280,000원', region: '망원동', icon: '🎮', color: '#eee9fb' },
  { id: 6, badge: '나눔', title: '읽기 좋은 소설책 모음', price: '무료나눔', region: '신림동', icon: '📚', color: '#fff1dc' },
  { id: 7, badge: 'NEW', title: '공기청정기 필터 새 제품', price: '25,000원', region: '상암동', icon: '🌿', color: '#e7f5f4' },
  { id: 8, badge: '인기', title: '반려동물 이동 가방', price: '40,000원', region: '연남동', icon: '🐾', color: '#fdecef' },
]

function Home() {
  return (
    <main className="home">
      <section className="category_menu">
        <div className="home_container">
          <nav className="category_list">
            {homeMenus.map((menu) => (
              <Link key={menu.path} to={menu.path} className="category_item">
                <span className="category_icon">{menu.icon}</span>
                <span>{menu.name}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="sale_post_section">
        <div className="home_container">
          <div className="section_heading">
            <h2>
              <span>오늘의 추천</span> 놓치지 마세요!
            </h2>
            <Link to="/trade">중고거래 전체보기 <span>›</span></Link>
          </div>

          <div className="sale_post_grid">
            {salePosts.map((salePost) => (
              <article className="sale_post_card" key={salePost.id}>
                <div className="sale_post_image" style={{ backgroundColor: salePost.color }}>
                  <span className="sale_post_badge">{salePost.badge}</span>
                  <span className="sale_post_placeholder">{salePost.icon}</span>
                </div>
                <div className="sale_post_content">
                  <h3>{salePost.title}</h3>
                  <p className="sale_post_region">{salePost.region}</p>
                  <strong className="sale_post_price">{salePost.price}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
