import { LobbyType } from './constants'

export interface HomeTourneyProps {
  navigation: any
  route: {
    params: {
      from?: string
      tab?: string
      lobbyType: LobbyType.TOURNAMENT
    }
  }
}
