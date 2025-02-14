import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

export interface PokerModalMiniTourneyProps {
  componentsRef: SharedComponentsRef
}

export interface PokerModalMiniTourneyContainerStyleProps {
  display: 'flex' | 'none' | undefined
  position: 'relative' | 'absolute' | undefined
}

export enum TAB_ITEMS {
  RANKING= 'Ranking',
  PRIZE= 'Prize',
  TABLES= 'Tables',
  BLINDS= 'Blinds',
  NONE = 'None'
}

export interface MiniTourneyData {
  gameMiniTourney: ObjectType
  gameTourneyStakeDetails: Array<any>
  rebuyEndLevel: number
  roomId: any
  error: boolean
  loaded: boolean
}

export const InitialMiniTourneyData: MiniTourneyData = {
  gameMiniTourney: {},
  gameTourneyStakeDetails: [],
  roomId: null,
  rebuyEndLevel: 0,
  error: false,
  loaded: false
}
