import type { Team } from "@/lib/types"
import { Badge } from "./ui/badge"

export const TeamCard = ({ team }: { team: Team }) => {
  const { players, teamName } = team
  return (
    <div className="space-y-2 rounded-2xl bg-blue-100 px-4 py-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg">{teamName}</h3>
        <p>
          <Badge>{players.length} players</Badge>
        </p>
      </div>

      <div className="space-y-2">
        {players.map((player, index) => (
          <div key={player.id} className="rounded-lg bg-card px-5 py-2.5">
            <p className="flex items-center gap-4 text-sm font-bold">
              <span>{index + 1}</span>
              {player.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
