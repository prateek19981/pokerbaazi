import { ACTIVE_AVATAR } from '@constants'

export interface Winner {
  rank: number
  username: string
  winnerId: number
  state: string
  avatarId: string
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
  prizeAmount: number
  dealMakingAccepted: boolean
}
export interface Tournament {
  tournamentName: string
  tournamentId: number
  isFeatured: boolean
  winners: (Winner | null)[]
}
export interface NpsResponse {
  hasNext: boolean
  npsStartDate: string
  tournaments: Tournament[]
}
