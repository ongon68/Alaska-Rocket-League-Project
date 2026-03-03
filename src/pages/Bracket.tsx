import { BracketNode } from "../components/BracketNode"


export const Bracket = () => {
    const matches = [
        { id:1, round: 1, team1: "Team A", team2: "Team B", score1: 2, score2: 1 },
        { id:2, round: 1, team1: "Team C", team2: "Team D", score1: 0, score2: 2 },
        { id:3, round: 1, team1: "Team E", team2: "Team F", score1: 3, score2: 0 },
        { id:4, round: 1, team1: "Team G", team2: "Team H", score1: 1, score2: 2 },

        { id:5, round: 2, team1: "Team A", team2: "Team D", score1: 2, score2: 0 },
        { id:6, round: 2, team1: "Team E", team2: "Team H", score1: 1, score2: 2 },

        { id:7, round: 3, team1: "Team A", team2: "Team H", score1: 2, score2: 0 },
    ]

    const rounds = Math.max(...matches.map(m => m.round))

    const matchesByRound = Array.from({ length: rounds }, (_, i) =>
        matches.filter(m => m.round === i + 1)
    )
    
    return (
    <div className="min-h-screen bg-zinc-900 text-white p-10">
      <h1 className="text-4xl font-bold mb-10">Tournament Bracket</h1>

      <div className="flex gap-16 overflow-x-auto">
        {matchesByRound.map((roundMatches, roundIndex) => (
          <div key={roundIndex} className="flex flex-col gap-12">
            <h2 className="text-xl font-semibold text-center">
              Round {roundIndex + 1}
            </h2>

            {roundMatches.map(match => (
              <BracketNode key={match.id} round={match.round} team1={match.team1} team2={match.team2} score1={match.score1} score2={match.score2} />
            ))}
          </div>
        ))}
      </div>
    </div>
    )

    


}