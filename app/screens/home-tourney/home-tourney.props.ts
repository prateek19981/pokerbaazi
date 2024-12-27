import { LOBBY_TYPE } from '@constants'
import { LobbyType } from './use-tourney-list'

export type TourneyComponentRef = {
  fetchTourneyList: FunctionType
}

export type HomeTourneyProps ={
  route: {
    params: {
      from?: string
      tab?: string
      lobbyType?: number
      shouldGoBack?: boolean
    }
  }
  setRefreshing: FunctionType
  setIsLoading: FunctionType
}

export type TourneyComponentProps = {
  listType: LobbyType
  lobbyType: LOBBY_TYPE
  setRefreshing: FunctionType
  setIsLoading: FunctionType
  onError: FunctionType
}
