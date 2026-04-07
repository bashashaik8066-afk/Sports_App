import {useEffect, useState} from 'react'
import './index.css'

const fallbackTeamImage =
  'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80'

const fallbackPlayerImage =
  'https://images.unsplash.com/photo-1547347298-4074fc3086f0?auto=format&fit=crop&w=900&q=80'

const teamsData = [
  {
    idTeam: '1',
    strTeam: 'Patna Pirates',
    strLeague: 'Pro Kabaddi League',
    strCountry: 'India',
    strBadge:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmJW8stuSKTGPoVaxKY-tp8EShnJF9dAiqOA&s",
  },
  {
    idTeam: '2',
    strTeam: 'Puneri Paltan',
    strLeague: 'Pro Kabaddi League',
    strCountry: 'India',
    strBadge:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC1FjhGnyQxjSDdwLZAuKPzGelJiWWaj6Ikw&s',
  },
  {
    idTeam: '3',
    strTeam: 'Bengaluru Bulls',
    strLeague: 'Pro Kabaddi League',
    strCountry: 'India',
    strBadge:
      'https://i.pinimg.com/736x/fe/90/18/fe90185f059eafa8641bd1b0d1161af8.jpg',
  },
  {
    idTeam: '4',
    strTeam: 'U Mumba',
    strLeague: 'Pro Kabaddi League',
    strCountry: 'India',
    strBadge:
      'https://yt3.googleusercontent.com/iSU4Cfcnng2KDsJo4mgABNGQGe0H2qqwGm2f-0Tk74XeKim3b-qEm9erND5ZJATMrGD0urW8cHk=s900-c-k-c0x00ffffff-no-rj',
  },
  {
    idTeam: '5',
    strTeam: 'Telugu Titans',
    strLeague: 'Pro Kabaddi League',
    strCountry: 'India',
    strBadge:
      'https://wallpapers.com/images/hd/telugu_-titans_-logo-whsjtvbws170x0qx-whsjtvbws170x0qx.jpg',
  },
  {
    idTeam: '6',
    strTeam: 'Gujarat Giants',
    strLeague: 'Pro Kabaddi League',
    strCountry: 'India',
    strBadge:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgvd85xnIQILqo8gK_75qca0aYm8UuGKmsbQ&s',
  },
  {
    idTeam: '7',
    strTeam: 'Dabang Delhi K.C.',
    strLeague: 'Pro Kabaddi League',
    strCountry: 'India',
    strBadge:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRW7eL8l5yhd4PvIEK5od8SKku6Kgc74lcCg&s',
  },
  {
    idTeam: '8',
    strTeam: 'Jaipur Pink Panthers',
    strLeague: 'Pro Kabaddi League',
    strCountry: 'India',
    strBadge:
      'https://khelnow.com/_next/image?url=https%3A%2F%2Fassets.khelnow.com%2Fnews%2Fuploads%2F2025%2F08%2FPKL-13.jpg&w=1920&q=75',
  },
]

const playersData = [
  {
    idPlayer: '101',
    strPlayer: 'Pardeep Narwal',
    strNationality: 'India',
    strPosition: 'Raider',
    strTeam: 'Bengaluru Bulls',
    playerImage:
      'https://www.prokabaddi.com/static-assets/waf-images/4a/d9/11/1-1/6HB9mMGWU8.JPG?v=2.39&w=1024',
  },
  {
    idPlayer: '102',
    strPlayer: 'Maninder Singh',
    strNationality: 'India',
    strPosition: 'Raider',
    strTeam: 'Bengal Warriorz',
    playerImage:
      'https://pbs.twimg.com/media/FJpKePRVgAAyai7.jpg',
  },
  {
    idPlayer: '103',
    strPlayer: 'Naveen Kumar',
    strNationality: 'India',
    strPosition: 'Raider',
    strTeam: 'Dabang Delhi K.C.',
    playerImage:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7xksPZf7JBpQ1tbzg_bmADIEIagzLVuIUJQ&s',
  },
  {
    idPlayer: '104',
    strPlayer: 'Pawan Sehrawat',
    strNationality: 'India',
    strPosition: 'All Rounder',
    strTeam: 'Telugu Titans',
    playerImage:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE-35ad7M_rDtVLM7XdDH1yFuM-YgRD5rwtg&s',
  },
  {
    idPlayer: '105',
    strPlayer: 'Arjun Deshwal',
    strNationality: 'India',
    strPosition: 'Raider',
    strTeam: 'Jaipur Pink Panthers',
    playerImage:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmQDQMOzlD7UdkBj4Lh45XlgCi2Kh-Cz4IzA&s',
  },
  {
    idPlayer: '106',
    strPlayer: 'Fazel Atrachali',
    strNationality: 'Iran',
    strPosition: 'Defender',
    strTeam: 'Gujarat Giants',
    playerImage:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq1k_MpB5fOD4M0tlbQ6oX1kTnOLMfJUMLVQ&s',
  },
  {
    idPlayer: '107',
    strPlayer: 'Aslam Inamdar',
    strNationality: 'India',
    strPosition: 'All Rounder',
    strTeam: 'Puneri Paltan',
    playerImage:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7JBGL8b7vnrRL9EUqqwWyC1i4kx_gTVWzHw&s',
  },
  {
    idPlayer: '108',
    strPlayer: 'Sachin Tanwar',
    strNationality: 'India',
    strPosition: 'Raider',
    strTeam: 'Tamil Thalaivas',
    playerImage:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHWdPxhQ16LhgAeKgJQnhCNbYxgqfdrvTDhw&s',
  },
]

const Kabaddi = () => {
  const [teams, setTeams] = useState([])
  const [players, setPlayers] = useState([])
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchKabaddiData = async () => {
      try {
        setLoading(true)

        setTeams(teamsData)
        setPlayers(playersData)

        const mockMatches = [
          {
            id: 1,
            homeTeam: 'Patna Pirates',
            awayTeam: 'Puneri Paltan',
            date: '2026-01-15',
            league: 'Pro Kabaddi League',
            result: 'Patna Pirates won 42-38',
          },
          {
            id: 2,
            homeTeam: 'Bengaluru Bulls',
            awayTeam: 'U Mumba',
            date: '2026-01-18',
            league: 'Pro Kabaddi League',
            result: 'U Mumba won 45-40',
          },
          {
            id: 3,
            homeTeam: 'Telugu Titans',
            awayTeam: 'Gujarat Giants',
            date: '2026-01-20',
            league: 'Pro Kabaddi League',
            result: 'Telugu Titans won 39-35',
          },
          {
            id: 4,
            homeTeam: 'Dabang Delhi K.C.',
            awayTeam: 'Jaipur Pink Panthers',
            date: '2026-01-22',
            league: 'Pro Kabaddi League',
            result: 'Dabang Delhi K.C. won 41-37',
          },
          {
            id: 5,
            homeTeam: 'Tamil Thalaivas',
            awayTeam: 'Haryana Steelers',
            date: '2026-01-24',
            league: 'Pro Kabaddi League',
            result: 'Haryana Steelers won 36-33',
          },
          {
            id: 6,
            homeTeam: 'Bengal Warriorz',
            awayTeam: 'UP Yoddhas',
            date: '2026-01-26',
            league: 'Pro Kabaddi League',
            result: 'Bengal Warriorz won 40-34',
          },
        ]

        setMatches(mockMatches)
      } catch (error) {
        console.error('Error fetching kabaddi data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchKabaddiData()
  }, [])

  if (loading) {
    return (
      <div className="sports-page">
        <h1 className="loading-text">Loading Kabaddi Data...</h1>
      </div>
    )
  }

  return (
    <div className="sports-page">
      <h1 className="page-heading">🤼‍♂️ Kabaddi Zone</h1>

      <section>
        <h2 className="section-title">PKL Teams</h2>
        <div className="teams-grid">
          {teams.map(team => (
            <div key={team.idTeam} className="team-card">
              <img
                src={team.strBadge || fallbackTeamImage}
                alt={team.strTeam}
                className="team-image"
                onError={e => {
                  e.target.src = fallbackTeamImage
                }}
              />
              <div className="card-content">
                <h3 className="team-name">{team.strTeam}</h3>
                <p className="team-info">{team.strLeague}</p>
                <p className="team-info">{team.strCountry}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">Players</h2>
        <div className="players-grid">
          {players.map(player => (
            <div key={player.idPlayer} className="player-card">
              <img
                src={player.playerImage || fallbackPlayerImage}
                alt={player.strPlayer}
                className="player-image"
                onError={e => {
                  e.target.src = fallbackPlayerImage
                }}
              />
              <div className="card-content">
                <h3 className="player-name">{player.strPlayer}</h3>
                <p className="player-info">🏛️ {player.strNationality || 'India'}</p>
                <p className="player-info">🎯 {player.strPosition || 'Kabaddi Player'}</p>
                <p className="player-info">👕 {player.strTeam || 'PKL Team'}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">Previous Matches</h2>
        <div className="matches-grid">
          {matches.map(match => (
            <div key={match.id} className="match-card">
              <h3 className="match-title">
                {match.homeTeam} <span>vs</span> {match.awayTeam}
              </h3>
              <p className="match-info">📅 {match.date}</p>
              <p className="match-info">🏆 {match.league}</p>
              <p className="match-result">{match.result}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Kabaddi