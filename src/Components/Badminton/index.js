import { useEffect, useState } from 'react'
import './index.css'

const Badminton = () => {
  const [leagues, setLeagues] = useState([])
  const [players, setPlayers] = useState([])
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBadmintonData = async () => {
      try {
        setLoading(true)

      
        const leaguesRes = await fetch(
          'https://www.thesportsdb.com/api/v1/json/3/all_leagues.php'
        )
        const leaguesData = await leaguesRes.json()
        const badmintonLeagues = leaguesData.leagues?.filter(
          league => league.strSport === 'Badminton'
        ) || []

        setLeagues(badmintonLeagues.slice(0, 8))

     
        const playersRes = await fetch(
          'https://www.thesportsdb.com/api/v1/json/3/searchplayers.php?p=PV%20Sindhu'
        )
        const playersData = await playersRes.json()

        const extraPlayers = [
          {
            idPlayer: '1',
            strPlayer: 'PV Sindhu',
            strNationality: 'India',
            strPosition: 'Singles',
            strThumb:
              'https://cdn.britannica.com/42/256942-050-835841C2/PV-Sindhu-2016-Rio-Olympics.jpg?w=400&h=300&c=crop',
          },
          {
            idPlayer: '2',
            strPlayer: 'Saina Nehwal',
            strNationality: 'India',
            strPosition: 'Singles',
            strThumb:
              'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_3J60-EiMWm86rq8FfveI8dW89RlitbIs0A&s',
          },
          {
            idPlayer: '3',
            strPlayer: 'Viktor Axelsen',
            strNationality: 'Denmark',
            strPosition: 'Singles',
            strThumb:
              'https://img.olympics.com/images/image/private/t_s_pog_staticContent_hero_xl_2x/f_auto/primary/bvqnbwwdgxbcfp1uqbve',
          },
          {
            idPlayer: '4',
            strPlayer: 'Carolina Marin',
            strNationality: 'Spain',
            strPosition: 'Singles',
            strThumb:
              'https://img.olympics.com/images/image/private/t_s_pog_staticContent_hero_xl_2x/f_auto/primary/wieafuf9bkx35inovs8i',
          },
        ]

        const apiPlayers = playersData.player ? playersData.player : []
        setPlayers([...apiPlayers, ...extraPlayers].slice(0, 8))

       
        const recentMatches = [
          {
            id: 1,
            homePlayer: 'PV Sindhu',
            awayPlayer: 'Carolina Marin',
            date: '2026-02-11',
            league: 'All England Open',
            result: 'PV Sindhu won 2-1'
          },
          {
            id: 2,
            homePlayer: 'Viktor Axelsen',
            awayPlayer: 'Anthony Ginting',
            date: '2026-02-14',
            league: 'BWF World Tour',
            result: 'Axelsen won 2-0'
          },
          {
            id: 3,
            homePlayer: 'Saina Nehwal',
            awayPlayer: 'Tai Tzu Ying',
            date: '2026-02-18',
            league: 'Malaysia Open',
            result: 'Tai Tzu Ying won 2-1'
          },
          {
            id: 4,
            homePlayer: 'Lakshya Sen',
            awayPlayer: 'Jonatan Christie',
            date: '2026-02-20',
            league: 'India Open',
            result: 'Lakshya Sen won 2-0'
          },
        ]
        setMatches(recentMatches)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchBadmintonData()
  }, [])

  if (loading) {
    return (
      <div className="badminton-page">
        <h1 className="loading-text">Loading Badminton Data...</h1>
      </div>
    )
  }

  return (
    <div className="badminton-page">
      <h1 className="badminton-heading">🏸 Badminton Page</h1>


      <section>
        <h2 className="section-title">🏆 Badminton Leagues</h2>
        <div className="leagues-grid">
          {leagues.length > 0 ? (
            leagues.map(each => (
              <div key={each.idLeague} className="league-card">
                <h3 className="league-name">{each.strLeague}</h3>
                <p className="league-info">{each.strSport}</p>
                {each.strCountry && (
                  <p className="league-info">{each.strCountry}</p>
                )}
              </div>
            ))
          ) : (
            <>
              <div className="league-card">
                <h3 className="league-name">BWF World Tour</h3>
                <p className="league-info">International Circuit</p>
              </div>
              <div className="league-card">
                <h3 className="league-name">All England Open</h3>
                <p className="league-info">Premier Tournament</p>
              </div>
              <div className="league-card">
                <h3 className="league-name">India Open</h3>
                <p className="league-info">BWF Event</p>
              </div>
            </>
          )}
        </div>
      </section>

      <section>
        <h2 className="section-title">📊 Recent Matches</h2>
        <div className="matches-grid">
          {matches.map(match => (
            <div key={match.id} className="match-card">
              <h3 className="match-title">
                {match.homePlayer} <span>vs</span> {match.awayPlayer}
              </h3>
              <p className="match-info">📅 {match.date}</p>
              <p className="match-info">🏆 {match.league}</p>
              <p className="match-result">{match.result}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">⭐ Top Players</h2>
        <div className="players-grid">
          {players.map(each => (
            <div key={each.idPlayer} className="player-card">
              <img
                src={
                  each.strThumb ||
                  each.strCutout ||
                  'https://via.placeholder.com/250x260?text=Badminton+Player'
                }
                alt={each.strPlayer}
                className="player-image"
              />
              <h3 className="player-name">{each.strPlayer}</h3>
              <p className="player-info">🌍 {each.strNationality}</p>
              <p className="player-info">
                🎯 {each.strPosition || 'Singles Player'}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Badminton