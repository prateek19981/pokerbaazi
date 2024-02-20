import { ACTIVE_AVATAR } from "@constants"

export interface GameEvent {
  cmd: string
  params: any
  delay: number
}

export interface RoundStartIndex {
  PREFLOP: number
  FLOP: number
  TURN: number
  RIVER: number
  WINNER: number
  SHOWDOWN: number
}

export interface RoomProperty {
  gameNumberOfCards: number
  numberOfSeats: number
  gameId: number
  isRit: boolean
  bigBlind: number
  smallBlind: number
  ante: number
}

export interface UserSeat {
  seatId: number
  avatarId: number
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
  username: string
  stake: number
  state: string
  cards: any[]
}

export interface Card {
  suit: string
  value: string
}

export interface TableCards {
  FLOP?: Card[]
  TURN?: Card[]
  RIVER?: Card[]
}

export interface HandHistory {
  events: GameEvent[]
  handId: number
  roundStartIndex: RoundStartIndex
  roomProperty: RoomProperty
  userSeats: UserSeat[]
  userSeatId: number
  currentUser: string
  holeCardEvent: GameEvent
}

export interface Config {
  Logger?: any
  Device?: any
  AvatarImages?: any
}
