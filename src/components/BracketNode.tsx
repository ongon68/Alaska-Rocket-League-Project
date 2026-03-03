interface BracketNodeProps {
  key: number;
  round: number;
  team1: string;
  team2: string;
  score1?: number;
  score2?: number;
}

export function BracketNode({key, round, team1, team2, score1, score2 }: BracketNodeProps) {
  return (
    <div>
    <p className="text-sm text-gray-400">Match {key} - Round {round}</p>
    <div className="bg-zinc-800 border border-zinc-700 rounded-lg w-64 p-4 shadow-lg">
      <div className="flex justify-between py-1">
        <span>{team1}</span>
        <span>{score1 ?? "-"}</span>
      </div>

      <div className="flex justify-between py-1">
        <span>{team2}</span>
        <span>{score2 ?? "-"}</span>
      </div>
    </div>
    </div>
  )
}