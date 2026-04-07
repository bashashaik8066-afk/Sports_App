import {useNavigate} from 'react-router-dom'
import {useEffect, useState} from 'react'
import './index.css'

const sportsImages = [
  {
    id: 1,
    url: 'https://img.freepik.com/free-vector/sport-text-banner-poster-design_1308-132612.jpg',
  },
  {
    id: 2,
    url: 'https://img.olympics.com/images/image/private/t_s_pog_staticContent_hero_xs_2x/f_auto/primary/sac5loalsyzzt4bskyhw',
  },
  {
    id: 3,
    url: 'https://blog.playo.co/wp-content/uploads/2017/03/badminton-shots.jpg',
  },
  {
    id: 4,
    url: 'https://www.netbet.com/in/blog/wp-content/uploads/2021/02/Kabaddi.png',
  },
]

const newsData = [
  {
    id: 1,
    title: 'India wins thrilling cricket match',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
    summary: 'India secured a thrilling victory after a tense finish in the final over.',
    date: '04 Apr 2026',
  },
  {
    id: 2,
    title: 'Football fans ready for weekend clash',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
    summary: 'Two strong teams are set to meet in one of the biggest matches of the week.',
    date: '04 Apr 2026',
  },
  {
    id: 3,
    title: 'Kabaddi league creates excitement again',
    image: 'https://img.olympics.com/images/image/private/t_s_16_9_g_auto/t_s_w1460/f_auto/primary/b8jzu3rbvk3wnau0pipb',
    summary: 'Fans enjoyed fast raids and strong defense in the latest kabaddi fixtures.',
    date: '03 Apr 2026',
  },
  {
    id: 4,
    title: 'Badminton player reaches semifinal',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80',
    summary: 'The player dominated the match and advanced comfortably into the semifinal.',
    date: '03 Apr 2026',
  },
]

const fallbackNewsImage = 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80'

const Homepage = () => {
  const navigate = useNavigate()
  const [currentValue, setCurrentValue] = useState(0)
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)

  const API_KEY = 'YOUR_API_KEY'
  const NEWS_URL = `https://newsapi.org/v2/top-headlines?country=in&category=sports&pageSize=12&apiKey=${API_KEY}`

  useEffect(() => {
    const getNews = async () => {
      setLoading(true)
      try {
        const response = await fetch(NEWS_URL)
        const data = await response.json()

        if (data.status === 'ok') {
          setNews(data.articles || [])
        }
      } catch (err) {
        console.log('API not working, showing static news')
      } finally {
        setLoading(false)
      }
    }

    getNews()
  }, [NEWS_URL])

  const rightArrow = () => {
    setCurrentValue(prev => (prev === sportsImages.length - 1 ? 0 : prev + 1))
  }

  const leftArrow = () => {
    setCurrentValue(prev => (prev === 0 ? sportsImages.length - 1 : prev - 1))
  }

  const formatDate = date => {
    const newDate = new Date(date)
    return newDate.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-top">
          <div>
            <p className="tagline">Live Sports Headlines</p>
            <h1 className="sports-title">Welcome to Sports Page</h1>
            <p className="hero-text">
              Read the latest football, cricket, kabaddi and badminton news in one place.
            </p>
          </div>

          <div className="hero-actions">
            <button type="button" onClick={() => navigate('/football')}>Football</button>
            <button type="button" onClick={() => navigate('/cricket')}>Cricket</button>
            <button type="button" onClick={() => navigate('/kabaddi')}>Kabaddi</button>
            <button type="button" onClick={() => navigate('/badminton')}>Badminton</button>
          </div>
        </div>

        <div className="slider-card">
          <img
            src={sportsImages[currentValue].url}
            alt="sports banner"
            className="sports-image"
          />
          <div className="overlay">
            <h2>Trending Sports Stories</h2>
            <p>Fresh updates, match stories and top headlines every day.</p>
          </div>
          <button type="button" className="arrow left" onClick={leftArrow}>❮</button>
          <button type="button" className="arrow right" onClick={rightArrow}>❯</button>
        </div>
      </div>

      <div className="news-section">
        <div className="section-header">
          <h2>Top Sports News</h2>
          <span>{loading ? 'Updating...' : `${news.length} Articles`}</span>
        </div>

        {loading && (
          <div className="news-grid">
            {[...Array(6)].map((_, index) => (
              <div className="news-card skeleton-card" key={index}>
                <div className="skeleton skeleton-image" />
                <div className="news-content">
                  <div className="skeleton skeleton-line large" />
                  <div className="skeleton skeleton-line" />
                  <div className="skeleton skeleton-line short" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && news.length > 0 && (
          <div className="news-grid">
            {news.map((item, index) => (
              <a
                key={index}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="news-card"
              >
                <img
                  src={item.urlToImage || fallbackNewsImage}
                  alt={item.title}
                  className="news-thumb"
                />
                <div className="news-content">
                  <div className="news-meta">
                    <span>{item.source?.name || 'Sports Desk'}</span>
                    <span>{formatDate(item.publishedAt)}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description || 'Click to read full article and latest sports updates.'}</p>
                  <div className="read-more">Read Full Story</div>
                </div>
              </a>
            ))}
          </div>
        )}

        <div className="featured-section">
          <h2 className="news-heading">Featured Sports Stories</h2>
          <div className="news-grid">
            {newsData.map(each => (
              <div className="news-card" key={each.id}>
                <img src={each.image} alt={each.title} className="news-image" />
                <div className="news-content">
                  <p className="news-date">{each.date}</p>
                  <h3 className="news-title">{each.title}</h3>
                  <p className="news-summary">{each.summary}</p>
                  <button type="button" className="read-btn">Read More</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Homepage