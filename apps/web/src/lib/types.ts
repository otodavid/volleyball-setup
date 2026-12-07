export interface Player {
  id: string
  name: string
  email: string
  rating: number
}

export interface Team {
  id: string
  players: Player[]
  teamName: string
}
