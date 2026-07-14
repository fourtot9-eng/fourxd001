import { useState } from 'react'
import contactImage from './assets/contact-image.png'
import restaurant1 from './assets/restaurant-1.png'
import restaurant2 from './assets/restaurant-2.png'
import restaurant3 from './assets/restaurant-3.png'
import restaurant4 from './assets/restaurant-4.png'
import restaurant5 from './assets/restaurant-5.png'
import restaurant6 from './assets/restaurant-6.png'
import users from './users.json'
import './App.css'

const heroImg = restaurant2
const restaurantFood = restaurant1
const restaurantCafe = restaurant3

const restaurants = [
  {
    name: 'ครัวคุณต๋อย สระบุรี',
    description: 'ร้านอาหารไทยอันโด่งดังในเมืองสระบุรี ที่มีเมนูหมูย่าง แกงป่า และอาหารจานเด่นที่คนท้องถิ่นนิยมกัน',
    location: '📍 ตำบลบ้านป่า อำเภอเมืองสระบุรี',
    image: restaurant1,
  },
  {
    name: 'บ้านสวนสระบุรี',
    description: 'บรรยากาศสวนร่มรื่น เหมาะสำหรับนั่งทานอาหารกับครอบครัวและกลุ่มเพื่อน พร้อมเมนูอร่อยและเครื่องดื่มเย็นสบาย',
    location: '📍 ตำบลหัวปลวก อำเภอเมืองสระบุรี',
    image: restaurant2,
  },
  {
    name: 'คาเฟ่ริมเขื่อนป่าสัก',
    description: 'คาเฟ่ชิลล์ริมเขื่อนที่มีของหวาน กาแฟสด และมุมถ่ายรูปสวย เหมาะกับวันพักผ่อนในสระบุรี',
    location: '📍 ตำบลห้วยบง อำเภอแก่งคอย',
    image: restaurant3,
  },
  {
    name: 'เรือนอาหารท้องถิ่นสระบุรี',
    description: 'เปิดรับประทานอาหารไทยพื้นบ้านและเมนูน้ำพริก แกงเผ็ด ที่มีรสชาติเข้มข้นและเป็นเอกลักษณ์',
    location: '📍 ตำบลพุนพิน อำเภอเมืองสระบุรี',
    image: restaurant4,
  },
  {
    name: 'โฮมสเตย์คาเฟ่สระบุรี',
    description: 'ร้านคาเฟ่ที่ผสมความอบอุ่นของบ้านและอาหารอร่อยในบรรยากาศเงียบสงบใกล้ชิดธรรมชาติ',
    location: '📍 ตำบลแก่งคอย อำเภอแก่งคอย',
    image: restaurant5,
  },
  {
    name: 'ร้านอาหารแนวครอบครัวสระบุรี',
    description: 'ร้านอาหารจานเดี่ยวและอาหารไทยรสชาติดั้งเดิม เหมาะกับการพาครอบครัวมาลิ้มรสความอร่อยของสระบุรี',
    location: '📍 ตำบลห้วยบง อำเภอเฉลิมพระเกียรติ',
    image: restaurant6,
  }
]

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('saraburi_user')
    return saved ? JSON.parse(saved) : null
  })
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [page, setPage] = useState('home')

  const handleLogin = (e) => {
    e.preventDefault()
    if (!username.trim() || !password.trim()) {
      setError('กรุณากรอกชื่อผู้ใช้งานและรหัสผ่าน')
      return
    }

    const foundUser = users.find(
      (u) => u.username === username.trim() && u.password === password
    )

    if (foundUser) {
      const userSession = {
        username: foundUser.username,
        displayName: foundUser.displayName
      }
      setUser(userSession)
      localStorage.setItem('saraburi_user', JSON.stringify(userSession))
      setError('')
      setUsername('')
      setPassword('')
      setPage('home')
    } else {
      setError('ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง')
    }
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('saraburi_user')
    setPage('home')
  }

  return (
    <div className="app-shell">
      {!user ? (
        <section className="content-page login-page-container" style={{ marginTop: '40px' }}>
          <div className="login-card">
            <div className="login-header">
              <span className="login-icon">🔒</span>
              <h2>เข้าสู่ระบบ</h2>
              <p>กรุณาเข้าสู่ระบบเพื่อเข้าชมข้อมูลร้านอาหารสระบุรี</p>
            </div>

            <form onSubmit={handleLogin} className="login-form">
              {error && <div className="error-message">{error}</div>}
              
              <div className="form-group">
                <label htmlFor="username">ชื่อผู้ใช้งาน</label>
                <input
                  type="text"
                  id="username"
                  placeholder="กรอกชื่อผู้ใช้งาน..."
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">รหัสผ่าน</label>
                <input
                  type="password"
                  id="password"
                  placeholder="กรอกรหัสผ่าน..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="login-submit-button">
                เข้าสู่ระบบ
              </button>
            </form>
          </div>
        </section>
      ) : (
        <>
          <header className="page-header">
            <div className="top-bar">
              <div className="brand-block">
                <span className="brand-mark">🍽️</span>
                <div>
                  <p className="brand-subtitle">Saraburi Restaurant</p>
                  <h1>ร้านอาหารสระบุรี</h1>
                </div>
              </div>

              <div className="nav-and-user">
                <nav className="page-nav" aria-label="เมนูหลัก">
                  {['home', 'restaurant', 'contact'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={page === item ? 'nav-button active' : 'nav-button'}
                      onClick={() => setPage(item)}
                    >
                      {item === 'home' ? 'หน้าแรก' : item === 'restaurant' ? 'ร้านอาหาร' : 'ติดต่อ'}
                    </button>
                  ))}
                </nav>

                <div className="user-section">
                  <div className="user-badge-container">
                    <span className="user-avatar">👤</span>
                    <span className="user-name">คุณ {user.displayName || user.username}</span>
                    <button type="button" className="logout-button" onClick={handleLogout}>
                      ออกจากระบบ
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <p className="welcome-text">
              สัมผัสประสบการณ์อาหารสระบุรีแบบพรีเมียม พร้อมแนะนำร้านเด็ดและบรรยากาศดีในทุกมื้อ
            </p>
          </header>

          <main className="page-body">
            {page === 'home' && (
              <section className="hero-page">
                <div className="hero-panel">
                  <div className="hero-label">
                    <span>📍</span> เสน่ห์สระบุรี
                  </div>
                  <h2>อาหารไทยรสล้ำ</h2>
                  <h1>อร่อยทุกคำในจังหวัดสระบุรี</h1>
                  <p>
                    คัดสรรร้านอาหารชื่อดัง บรรยากาศเย็นสบาย และเมนูท้องถิ่นที่ทำให้วันพักผ่อนของคุณพิเศษกว่าเดิม
                  </p>
                  <div className="hero-actions">
                    <button type="button" className="primary-button" onClick={() => setPage('restaurant')}>
                      ดูร้านอาหาร
                    </button>
                    <button type="button" className="secondary-button" onClick={() => setPage('contact')}>
                      ติดต่อเรา
                    </button>
                  </div>
                </div>

                <div className="hero-cards">
                  <article className="hero-card hero-card-large">
                    <img src={heroImg} alt="วิวร้านอาหารในสระบุรี" />
                    <div className="hero-card-copy">
                      <strong>ร้านดังสระบุรี</strong>
                      <p>รสชาติแท้ไทยในบรรยากาศพรีเมียม</p>
                    </div>
                  </article>

                  <div className="hero-card-stack">
                    <article className="hero-card small-card">
                      <img src={restaurantFood} alt="อาหารไทยจานเด็ด" />
                      <div className="hero-card-copy">
                        <strong>จานเด็ด</strong>
                        <p>เมนูที่ต้องลอง</p>
                      </div>
                    </article>
                    <article className="hero-card small-card">
                      <img src={restaurantCafe} alt="คาเฟ่สบายๆ" />
                      <div className="hero-card-copy">
                        <strong>คาเฟ่ชิลล์</strong>
                        <p>บรรยากาศดีใกล้ธรรมชาติ</p>
                      </div>
                    </article>
                  </div>
                </div>
              </section>
            )}

            {page === 'restaurant' && (
              <section className="content-page">
                <div className="section-header">
                  <h2>ร้านอาหารสระบุรี</h2>
                  <p>สำรวจร้านอาหารรสชาติพิเศษ ที่คัดมาเพื่อการเดินทางของคุณ</p>
                </div>
                <div className="card-grid">
                  {restaurants.map((restaurant) => (
                    <article className="place-card" key={restaurant.name}>
                      <img src={restaurant.image} alt={restaurant.name} />
                      <div className="card-content">
                        <h3>{restaurant.name}</h3>
                        <p>{restaurant.description}</p>
                        <span>{restaurant.location}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {page === 'contact' && (
              <section className="content-page contact-page">
                <div className="contact-card">
                  <img className="contact-photo" src={contactImage} alt="ภาพติดต่อร้านอาหาร" />
                  <div className="contact-details">
                    <h2>ติดต่อเรา</h2>
                    <p>โทรศัพท์: 064-965-0582</p>
                    <p>ที่อยู่: 124 ม.1 ต.วิหารแดง จ.สระบุรี</p>
                  </div>
                </div>
              </section>
            )}
          </main>
        </>
      )}
    </div>
  )
}

export default App
