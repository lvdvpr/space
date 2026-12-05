import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './Common.css'

const homeMenuOptions = {
  100 : { icon: '🛍️', path: '/trades' },
  200 : { icon: '🛒', path: '' },
  300 : { icon: '💬', path: '' },
  400 : { icon: '👥', path: '' },
  500 : { icon: '🤝', path: '' },
  600 : { icon: '🎡', path: '' },
  700 : { icon: '🏘️', path: '' },
  800 : { icon: '📔', path: '' },
}

function Home() {
  const [homeMenus, setHomeMenus] = useState([])
  const [menuError, setMenuError] = useState('')
  const [tradePosts, setTradePosts] = useState(null)
  const [tradeError, setTradeError] = useState('')

  useEffect(() => {
    async function loadHomeMenus() {
      try {
        const response = await fetch('/api/categories')
        if (!response.ok) {
          throw new Error('홈 메뉴 조회 실패')
        }
        const data = await response.json()
        setHomeMenus(data)
      } catch {
        setMenuError('홈 메뉴를 불러오지 못했습니다.')
      }
    }
    loadHomeMenus()
  }, [])

  useEffect(() => {
    async function loadTradePosts() {
      try {
        const response = await fetch('/api/trades/itemList')

        if (!response.ok) {
          throw new Error('상품 조회 실패')
        }

        const items = await response.json()
        setTradePosts(items)
      } catch {
        setTradeError('상품을 불러오지 못했습니다.')
      }
    }

    loadTradePosts()
  }, [])

  return (
    <main className="page">
      <section className="category_menu">
        <div className="page_container">
          {menuError ? (
            <p className="error_banner">
              <span className="error_banner_icon">!</span>
              {menuError}
            </p>
          ) : (
            <div className="home_category_list">
              {homeMenus.map((menu) => {
                const options = homeMenuOptions[menu.categoryId]
                return (
                  <Link key={menu.categoryId} to={options?.path ?? '/'} className="category_item">
                    <span className="category_icon">{options?.icon ?? '📁'}</span>
                    <span>{menu.categoryName}</span>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>
      <section className="trade_post_section">
        <div className="page_container">
          <div className="section_heading">
            <h2>
              <span>오늘의 추천</span> 놓치지 마세요!
            </h2>
            <Link to="/trades">중고거래 전체보기 <span>›</span></Link>
          </div>
          { tradeError ? (<p className='error_banner'><span className="error_banner_icon">!</span>{tradeError}</p>) : tradePosts === null ? (<p>상품을 불러오는 중입니다.</p>) : 
          tradePosts.length === 0 ? (<p>등록된 상품이 없습니다.</p>) : 
            ( 
              <div className="trade_post_grid">
                {tradePosts.map((tradePost) => (
                  <article className="trade_post_card" key={tradePost.itemId}>
                    <div className="trade_post_image" style={{ backgroundColor: '#e9f7f1' }}>
                      <span className="trade_post_badge">{tradePost.status}</span>
                      {tradePost.imageUrl ? (<img src={tradePost.imageUrl} />) : (<span className="trade_post_placeholder">🛸</span>)}
                    </div>
                    <div className="trade_post_content">
                      <h3>{tradePost.title}</h3>
                      <p className="secondary_text">{tradePost.nickname}</p> 
                      <p className="secondary_text">💗{tradePost.favoriteCount} 💬{tradePost.chatRoomCount}</p>
                      <p className="secondary_text">{tradePost.umd}</p>
                      <strong className="post_price">{tradePost.price}원</strong>
                    </div>
                  </article>
                ))}
              </div>
            )
          }
        </div>
      </section>
    </main>
  )
}

export default Home
