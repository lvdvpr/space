import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import '../Common.css'
import './TradeList.css'

const categoryOptions = {
  1 : { icon: '💻', path: '' },
  2 : { icon: '🏠', path: '' },
  3 : { icon: '🛋️', path: '' },
  4 : { icon: '🧸', path: '' },
  5 : { icon: '👗', path: '' },
  6 : { icon: '👕', path: '' },
  7 : { icon: '✨', path: '' },
  8 : { icon: '📚', path: '' },
  9 : { icon: '⚽', path: '' },
  10 : { icon: '🎮', path: '' },
  11 : { icon: '🐶', path: '' },
  12 : { icon: '🧰', path: '' },
}

function TradeList() {
    const [categories, setCategories] = useState([])
    const [categoryError, setCategoryError] = useState('')
    const [tradePosts, setTradePosts] = useState([])
    const [tradeError, setTradeError] = useState('')

    useEffect(() => {
      async function loadCategories() {
        try {
          const response = await fetch('/api/categories?parentId=100')
          if (!response.ok) {
            throw new Error('카테고리 조회 실패')
          }
          const data = await response.json()
          setCategories(data)
        } catch {
          setCategoryError('카테고리를 불러오지 못했습니다.')
        }
      }
      loadCategories()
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
              {categoryError ? (
                <p className="error_banner">
                  <span className="error_banner_icon">!</span>
                  {categoryError}
                </p>
              ) : (
                <div className="trade_category_list">
                  {categories.map((category) => {
                    const options = categoryOptions[category.categoryId]
                    return (
                      <Link key={category.categoryId} to={options?.path ?? '/'} className='category_item'>
                        <span className='category_icon'>{options?.icon ?? '📁'}</span>
                        <span>{category.categoryName}</span>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          </section>
          <section className="trade_post_section">
            <div className="page_container">
              <div className="trade_post_grid">
                {tradePosts.map((tradePost) => (
                  <article className="trade_post_card" key={tradePost.itemId}>
                    <Link to={`/trades/${tradePost.itemId}`} className="trade_post_link">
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
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>
    )
}

export default TradeList
