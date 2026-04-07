import {useEffect, useState} from 'react'
import './index.css'

const fallbackTeamImage =
  'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80'

const fallbackPlayerImage =
  'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80'

const Football = () => {
  const [teams, setTeams] = useState([])
  const [players, setPlayers] = useState([])
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFootballData = async () => {
      try {
        setLoading(true)

        const teamsRes = await fetch(
          'https://www.thesportsdb.com/api/v1/json/3/search_all_teams.php?l=English%20Premier%20League'
        )
        const teamsData = await teamsRes.json()
        const footballTeams = teamsData.teams ? teamsData.teams.slice(0, 8) : []
        setTeams(footballTeams)

        if (footballTeams.length > 0) {
          const teamId = footballTeams[0].idTeam

          const playersRes = await fetch(
            `https://www.thesportsdb.com/api/v1/json/3/lookup_all_players.php?id=${teamId}`
          )
          const playersData = await playersRes.json()
          setPlayers(playersData.player ? playersData.player.slice(0, 8) : [])

          const matchesRes = await fetch(
            `https://www.thesportsdb.com/api/v1/json/3/eventslast.php?id=${teamId}`
          )
          const matchesData = await matchesRes.json()
          setMatches(matchesData.results ? matchesData.results.slice(0, 6) : [])
        }
      } catch (error) {
        console.error('Error fetching football data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFootballData()
  }, [])

  if (loading) {
    return (
      <div className="sports-page">
        <h1 className="loading-text">Loading Football Data...</h1>
      </div>
    )
  }

  return (
    <div className="sports-page">
      <h1 className="page-heading">⚽ Football Zone</h1>

      <section>
        <h2 className="section-title">Top Teams</h2>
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
                <p className="player-info">🎯 {player.strPosition || 'Football Player'}</p>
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
            <div key={match.idEvent} className="match-card">
              <h3 className="match-title">
                {match.strHomeTeam} <span>vs</span> {match.strAwayTeam}
              </h3>
              <p className="match-info">📅 {match.dateEvent}</p>
              <p className="match-info">🏆 {match.strLeague}</p>
              <p className="match-result">
                {match.intHomeScore} - {match.intAwayScore}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Football