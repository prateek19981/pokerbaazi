import {
  IBlindStructureData,
  IClubbedPrizeListData,
  IDynamicLobbyData,
  IPrizeListData,
  IRankListData,
  ITableListData
} from '@baazi-games/connector-services'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new.ts'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

export enum TAB_ITEMS {
  RANKING= 'Ranking',
  PRIZE= 'Prize',
  TABLES= 'Tables',
  BLINDS= 'Blinds',
  NONE = 'None'
}

export interface ITourneyHeaderData {
  isLoading: boolean
  isError: boolean
  tourneyLobby: TTourneyDetailsV2Type | null
  table: PokerTableViewNew | null
}

export const InitialTourneyHeaderData: ITourneyHeaderData = {
  isLoading: true,
  isError: false,
  tourneyLobby: null,
  table: null
}

export interface IMiniTourneyTabData {
  isLoading: boolean
  rankListData: IRankListData[]
  prizeListData: IPrizeListData[]
  clubbedPrizeListData: IClubbedPrizeListData[]
  tableListData: ITableListData[]
  blindListData: IBlindStructureData[]
  dynamicLobbyData: IDynamicLobbyData | null | undefined
}

export const InitialMiniTourneyTabData: IMiniTourneyTabData = {
  isLoading: true,
  rankListData: [],
  prizeListData: [],
  clubbedPrizeListData: [],
  tableListData: [],
  blindListData: [],
  dynamicLobbyData: undefined
}

export interface IPokerModalMiniTourneyV2Props {
  componentsRef: SharedComponentsRef
}

export interface IPokerModalMiniTourneyV2Ref {
  show: () => void
  hide: () => void
}
