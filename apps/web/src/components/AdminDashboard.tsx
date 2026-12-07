import type { Team } from "@/lib/types"
import { GameDetail } from "./GameDetail"
import { WelcomeBanner } from "./WelcomeBanner"
import { TeamCard } from "./TeamCard"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card"

const teams: Team[] = [
  {
    id: "team-a",
    teamName: "Team A",
    players: [
      {
        id: "player-1",
        name: "Alex Chen",
        email: "alex@example.com",
        rating: 5,
      },
      {
        id: "player-2",
        name: "Jordan Lee",
        email: "jordan@example.com",
        rating: 3,
      },
      {
        id: "player-3",
        name: "Sam Patel",
        email: "sam@example.com",
        rating: 4,
      },
      {
        id: "player-4",
        name: "Taylor Brooks",
        email: "taylor@example.com",
        rating: 2,
      },
    ],
  },
  {
    id: "team-b",
    teamName: "Team B",
    players: [
      {
        id: "player-5",
        name: "Morgan Kim",
        email: "morgan@example.com",
        rating: 4,
      },
      {
        id: "player-6",
        name: "Casey Nguyen",
        email: "casey@example.com",
        rating: 5,
      },
      {
        id: "player-7",
        name: "Riley Singh",
        email: "riley@example.com",
        rating: 2,
      },
      {
        id: "player-8",
        name: "Jamie Wilson",
        email: "jamie@example.com",
        rating: 3,
      },
    ],
  },
]

export const AdminDashboard = () => {
  return (
    <div>
      <WelcomeBanner role="admin" />

      <GameDetail />

      <Card>
        <CardHeader>
          <CardDescription className="tracking-wider uppercase">
            match line-up
          </CardDescription>
          <CardTitle>teams</CardTitle>
        </CardHeader>

        <CardContent>
          {teams.map((team) => (
            <TeamCard key={team.id} team={team} />
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
