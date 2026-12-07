import { Lock } from "lucide-react"
import { Badge } from "./ui/badge"

type RoleType = "admin" | "player"
interface Content {
  heading: string
  description: string
  badge: string
}

interface Role {
  role: RoleType
}

const WelcomeMessage: Record<RoleType, Content> = {
  admin: {
    heading: "Run the next game.",
    description:
      "Set the session, collect responses, and build teams without the group chat chaos",
    badge: "admin command center",
  },
  player: {
    heading: "Hey David",
    description:
      "Let the group know if you are playing, then check back when teams are ready.",
    badge: "player dashboard",
  },
}

export const WelcomeBanner = ({ role }: Role) => {
  return (
    <div>
      <p className="flex items-center gap-2">
        <span className="h-px w-7 bg-muted-foreground" />{" "}
        {WelcomeMessage[role].badge}
      </p>
      <h1>{WelcomeMessage[role].heading}</h1>
      <p>{WelcomeMessage[role].description}</p>

      {role === "admin" && (
        <Badge>
          <Lock />
          <span>Skill ratings are private</span>
        </Badge>
      )}
    </div>
  )
}
