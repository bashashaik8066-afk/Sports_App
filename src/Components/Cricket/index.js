import {useEffect, useState} from 'react'
import './index.css'

const fallbackTeamImage =
  'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=900&q=80'

const fallbackPlayerImage =
  'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=900&q=80'

const Cricket = () => {
  const [teams, setTeams] = useState([])
  const [players, setPlayers] = useState([])
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCricketData = async () => {
      try {
        setLoading(true)

        const teamsRes = await fetch(
          'https://www.thesportsdb.com/api/v1/json/3/search_all_teams.php?l=Indian%20Premier%20League'
        )
        const teamsData = await teamsRes.json()
        const cricketTeams = teamsData.teams ? teamsData.teams.slice(0, 8) : []
        setTeams(cricketTeams)

        if (cricketTeams.length > 0) {
          const teamId = cricketTeams[0].idTeam

          const playersRes = await fetch(
            `https://www.thesportsdb.com/api/v1/json/3/lookup_all_players.php?id=${teamId}`
          )
          const playersData = await playersRes.json()
          setPlayers(playersData.player ? playersData.player.slice(0, 8) : [])
        }

        const mockMatches = [
          {
            id: 1,
            homeTeam: 'Mumbai Indians',
            awayTeam: 'Chennai Super Kings',
            date: '2026-03-20',
            league: 'Indian Premier League',
            result: 'MI won by 6 wickets',
          },
          {
            id: 2,
            homeTeam: 'Royal Challengers Bengaluru',
            awayTeam: 'Sunrisers Hyderabad',
            date: '2026-03-22',
            league: 'Indian Premier League',
            result: 'RCB won by 12 runs',
          },
          {
            id: 3,
            homeTeam: 'Delhi Capitals',
            awayTeam: 'Kolkata Knight Riders',
            date: '2026-03-24',
            league: 'Indian Premier League',
            result: 'KKR won by 4 wickets',
          },
          {
            id: 4,
            homeTeam: 'Rajasthan Royals',
            awayTeam: 'Punjab Kings',
            date: '2026-03-26',
            league: 'Indian Premier League',
            result: 'RR won by 18 runs',
          },
        ]
        setMatches(mockMatches)
      } catch (error) {
        console.error('Error fetching cricket data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCricketData()
  }, [])

  if (loading) {
    return (
      <div className="sports-page">
        <h1 className="loading-text">Loading Cricket Data...</h1>
      </div>
    )
  }

  return (
    <div className="sports-page">
      <h1 className="page-heading">🏏 Cricket Hub</h1>

      <section>
        <h2 className="section-title">IPL Teams</h2>
        <div className="teams-grid">
          {teams.map(team => (
            <div key={team.idTeam} className="team-card">
              <img
                src={team.strBadge || fallbackTeamImage}
                alt={team.strTeam}
                className="team-image"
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
                src={player.strCutout || player.strThumb || fallbackPlayerImage}
                alt={player.strPlayer}
                className="player-image"
              />
              <div className="card-content">
                <h3 className="player-name">{player.strPlayer}</h3>
                <p className="player-info">🏛️ {player.strNationality || 'Unknown'}</p>
                <p className="player-info">🎯 {player.strPosition || 'Cricketer'}</p>
                <p className="player-info">👕 {player.strTeam || teams[0]?.strTeam}</p>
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

export default Cricket