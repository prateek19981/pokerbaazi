import { BlockerType } from '../../components/screen-blocker/screen-blocker.props'

export interface PokerTableMainProps {
  route?: {
    params?: {
      openTableIds?: {
        id?: string
        roomId?: number
        serverId?: number
        tourneyId?: number
        gameType?: number
        lobbyId?: number
        serverUrl?: string
        isFromTourney?: false
      }[]
      blockerType?: BlockerType
    },
  }
}
