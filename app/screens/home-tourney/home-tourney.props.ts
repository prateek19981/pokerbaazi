import { LOBBY_TYPE } from '@constants'

export type TourneyComponentRef = {
  fetchTourneyList: FunctionType
}

export type HomeTourneyProps ={
  route: {
    params: {
      from?: string
      tab?: string
      lobbyType?: number
    }
  }
  setRefreshing: FunctionType
  setIsLoading: FunctionType
}

export type TourneyComponentProps ={
  listType: 'TOURNAMENT' | 'FREE_ROLL' | 'TOURNAMENT_REGISTERED' | 'FREE_ROLL_REGISTERED'
  lobbyType: LOBBY_TYPE
  setRefreshing: FunctionType
  setIsLoading: FunctionType
}
