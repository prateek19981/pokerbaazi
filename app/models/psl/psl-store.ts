import { flow, ModelActions, ModelProperties, types } from 'mobx-state-tree'
import { RootViewsType, withRootStore } from '../extensions/with-root-store'
import moment from 'moment'
import { delay, Device, Storage } from '@utils'
import { PSL_DEFAULT_TEAM } from '../../screens/psl/psl-auction-info/psl-default-team'
import { LayoutRectangle } from 'react-native'
import { Api, Logger } from '@services'

const LEADERBOARD_ID = 174801

export enum PSL_WIDGET_STATE {
  NONE = 'NONE',
  KYC = 'KYC',
  ELIGIBILITY = 'ELIGIBILITY',
  PRE_TICKET_ISSUE = 'PRE_TICKET_ISSUE',
  CLAIM_TICKET = 'CLAIM_TICKET',
  QUALIFIER = 'QUALIFIER',
  POST_QUALIFIER = 'POST_QUALIFIER',
  WATCH_AUCTION = 'WATCH_AUCTION'
}

export enum PSL_ELIGIBILITY_TYPE {
  NUM_OF_TOURNAMENTS = 'NUM_OF_TOURNAMENTS'
}

export type PSLUserTournamentStatus = 'PLAYED' | 'REGISTERED' | 'NONE'
export type PSLTournamentStatus = 'REGISTERING' | 'ANNOUNCED' | 'LATE_REG' | 'FINISHED' | 'STARTED' | 'CANCELLED'

export interface IPSLQualifier {
  tourneyId: number
  isNGE: boolean
  lateRegEndTime: number
  lobbyName: string
  serverUrl: string
  startTime: number
  status: PSLTournamentStatus
  userTournamentStatus: PSLUserTournamentStatus
  tourneyName: string
  tourneyShortName: string
  serverId: null | number
  startDate: string // e.g. 5/15/2025, 7:40:18 AM
  description: string
  gameType: string
  buyIn: number
}

export interface IPSLUserTickets {
  isClaimed: boolean
  total: number
  completed: number
  registered: number
  unused: number
}

export type LeaderBoardItem = {
  rank: number | null
  userName: string
  userId: number | string
  noOfGames: number | null
  points: number | null
}
export interface IPSLLeaderBoard {
  currentUser: Partial<LeaderBoardItem>
  leaderBoard: LeaderBoardItem[]
}
export interface ITeamMember {
  avatar: string
  name: string
  designation: string
}
export interface ITeamSection {
  title: string
  members: ITeamMember[]
}
export interface IPSLTeamInfo {
  teamId: number
  logo: string
  name: string
  team: ITeamSection[]
}
export interface IPSLData {
  isQualifiedForAuction: boolean
  homeWidgetLayout: LayoutRectangle
  homeWidgetInFocus: boolean
  userEligible: boolean | null
  userTickets: IPSLUserTickets
  qualifiersList: IPSLQualifier[]
  userRank: number | null
  totalParticipation: number | null
  userPoints: number | null
  leaderBoardEntries: IPSLLeaderBoard
  teamInfo: IPSLTeamInfo
  qualifierCutoffRank: number
  leaderBoardSearchQuery: string
  leaderBoardSortingOrder: SortOrder
}
interface IPSLViews {
  isQualifierStarted: boolean
  isQualifierEnded: boolean
  isAuctionStarted: boolean
  isAuctionEnded: boolean
  latestOpenQualifier?: IPSLQualifier
  widgetState: PSL_WIDGET_STATE
  currentQualifierIndex: number
  leaderboardData: LeaderBoardItem[]
}
type LastSeenRankUpdateItem = {
  lastSeenRankUpdateModalTime: number
  lastSeenModalRank: number
  lastSeenModalPoints: number
}
type RankItemGrid = { title: string; image: string; value: number; key: string; jumpValue: number }
interface IRankChangeConfig {
  rankUpImage: string
  rankUpBgImage: string
  rankDownImage: string
  rankDownBgImage: string
  rankSameImage: string
  rankSameBgImage: string
  rankUpText: string
  rankDownText: string
  rankSameText: string
}
type MessageItemBlock = {
  topTitle: string
  topDesc: string
  title: string
  desc: string
}
interface ILeaderboardUpdateConfig {
  title: string
  topBgImage: string
  rankItemGrid: RankItemGrid[]
  rankChangeConfig: IRankChangeConfig
  messageItem: {
    image?: string
    rankUp: MessageItemBlock
    rankDown: MessageItemBlock
    rankSame: MessageItemBlock
    ticketExhausted: MessageItemBlock
    title: string
    description: string
  }
  buttonText: string
}

type ClaimTicketResponse = {
  kind: string
  msg: {
    isSuccess: boolean
    totalTickets: number
    message: string
  }
}

type GetPSLDataResponse = {
  kind: string
  msg: {
    data: {
      userEligible: true
      userTickets: IPSLUserTickets
      qualifiers: IPSLQualifier[]
      userRank: null
      totalParticipation: null
      userPoints: null
      isQualifiedForAuction: false
    }
  }
}
export type SortOrder = 'ASC' | 'DESC'

interface IPSLActions extends ModelActions {
  getPSLData: () => void
  claimTicket: () => Promise<boolean>
  clearPSLStore: () => void
  fetchTeam: (teamId: string | number) => Promise<boolean>
  fetchLeaderBoard: () => Promise<void>
  showPSLRankUpdateModal: () => Promise<ILeaderboardUpdateConfig | undefined>
  setHomePSLWidgetLayout: (layoutMap: LayoutRectangle) => void
  onHomeScreenScroll: (yOffset: number, layoutHeight: number) => void
  setLeaderBoard: (leaderboard: IPSLLeaderBoard) => void
  setLeaderBoardSearchQuery: (query: string) => void
  setLeaderBoardSortingOrder: (order: SortOrder) => void
}

// TODO: - Set INITIAL STATE to initValues after API Integration
const initialState: IPSLData = {
  isQualifiedForAuction: false,
  homeWidgetLayout: {
    x: 0,
    y: 0,
    width: 0,
    height: 0
  },
  homeWidgetInFocus: false,
  qualifierCutoffRank: 40,
  userEligible: false,
  userTickets: {
    isClaimed: false,
    total: 0,
    completed: 0,
    registered: 0,
    unused: 0
  },
  qualifiersList: [],
  userRank: null,
  totalParticipation: null,
  userPoints: null,
  leaderBoardEntries: {
    currentUser: {},
    leaderBoard: []
  },
  leaderBoardSearchQuery: '',
  leaderBoardSortingOrder: 'DESC',
  teamInfo: PSL_DEFAULT_TEAM
}

export type PSLModelType = RootViewsType & IPSLData & IPSLViews & IPSLActions & ModelProperties

const LAST_RANK_UPDATE_STORAGE_KEY = 'LAST_RANK_UPDATE_STORAGE_KEY'

const pslActions = (self: PSLModelType): IPSLActions => ({
  getPSLData: flow(function *() {
    try {
      const response: GetPSLDataResponse = yield Api.getPSLData()
      const data = response?.msg?.data ?? {}
      if (data) {
        self.userEligible = data.userEligible
        if (data.userTickets) {
          self.userTickets = { ...self.userTickets, ...data.userTickets }
        }
        if (data.qualifiers?.length) {
          self.qualifiersList = data.qualifiers
        }
        self.userRank = data.userRank
        self.userPoints = data.userPoints
        self.totalParticipation = data.totalParticipation
        self.isQualifiedForAuction = data.isQualifiedForAuction
      }
    } catch (error) {
      Logger.error(`PSLStore::getPSLData - ${JSON.stringify(error)}`, error)
    }
  }),

  claimTicket: flow(function *() {
    try {
      const response: ClaimTicketResponse = yield Api.postClaimPSLTickets()
      const { isSuccess = false, totalTickets = 0 } = response?.msg ?? {}
      if (isSuccess) {
        self.userTickets = { ...self.userTickets, total: totalTickets,  isClaimed: true }
      }
      return isSuccess
    } catch (error) {
      // TODO: HANDLE APPROPRIATE ERROR MESSAGE
      self.rootStore.onApiError({ error: new Error('Something went wrong. Please try again!') })
      Logger.error(`PSLStore::getPSLData - ${JSON.stringify(error)}`, error)
      return false
    }
  }),

  fetchTeam: flow(function *(teamId: string | number) {
    if (!self.isAuctionEnded) return true

    if (self.teamInfo?.teamId !== teamId) {
      yield delay(500)
      return true
    }
    return false
  }),

  fetchLeaderBoard: flow(function *(){
    const payload = {
      leaderboard_id: LEADERBOARD_ID
    }
    try {
      const response = yield Api.getPSLLeaderboard(payload)
      self.setLeaderBoard(response?.msg)
    } catch (error) {
      self.rootStore.onApiError({ error })
      Logger.error(`PSLModel::fetchLeaderBoard: ${JSON.stringify(error)}`, error)
    }
  }),

  // TODO: update data inside clearPLSStore and initialstate
  clearPSLStore: (): void => {
    self.isQualifiedForAuction = false
    self.userEligible = false
    self.userTickets = {
      isClaimed: false,
      total: 0,
      completed: 0,
      registered: 0,
      unused: 0
    }
    self.qualifiersList = []
    self.userRank = null
    self.totalParticipation = null
    self.userPoints = null
    self.leaderBoardEntries = {
      currentUser: {
        userName: '',
        rank: null,
        noOfGames: null,
        userId: '',
        points: null
      },
      leaderBoard: []
    }
  },

  showPSLRankUpdateModal: async (): Promise<ILeaderboardUpdateConfig | undefined> => {
    if (!(self.userRank && self.userPoints)) return // initial value to be set in storage as well as update values needds to be non null for adequate comparison over time

    const lastSeenRankUpdate: LastSeenRankUpdateItem | null = await Storage.load(LAST_RANK_UPDATE_STORAGE_KEY, Device.isRelease)
    if (!lastSeenRankUpdate) {
      // set ILastSeenRankUpdate Item in storage with initital values
      await Storage.save(
        LAST_RANK_UPDATE_STORAGE_KEY,
        {
          lastSeenRankUpdateModalTime: Date.now(),
          lastSeenModalRank: self.userRank,
          lastSeenModalPoints: self.userPoints
        },
        Device.isRelease
      )
      return
    }

    const shownRecently = Date.now() - lastSeenRankUpdate.lastSeenRankUpdateModalTime < 86400000 // shown within 24 hrs
    if (shownRecently || !self.userTickets?.unused) return // to be shown after 24 hrs, with checks that user has remaining tickets
    const rankUpdateModalConfig: ILeaderboardUpdateConfig = self.rootStore.AppStaticConfigStore.pslConfig?.pslLeaderboardUpdateModalConfig
    if (rankUpdateModalConfig.rankItemGrid?.length) {
      let rankChange = 0
      rankUpdateModalConfig.rankItemGrid.forEach?.((item: RankItemGrid) => {
        if (item.key === 'primary' && self.userRank) {
          item.value = self.userRank
          item.jumpValue = lastSeenRankUpdate.lastSeenModalRank - self.userRank
          rankChange = lastSeenRankUpdate.lastSeenModalRank - self.userRank
        } else if (item.key === 'secondary' && self.userPoints) {
          item.value = self.userPoints
          item.jumpValue = self.userPoints - lastSeenRankUpdate.lastSeenModalPoints
        }
      })
      if (rankUpdateModalConfig.messageItem) {
        const hasTopRank = self.userRank >= self.qualifierCutoffRank
        const hasExhaustedAllTickets = self.userTickets?.completed === self.userTickets?.completed
        const { rankUp, rankDown, rankSame, ticketExhausted } = rankUpdateModalConfig.messageItem

        const getMessage = (category: MessageItemBlock): { title: string; description: string } => ({
          title: hasTopRank ? category.topTitle : category.title,
          description: hasTopRank ? category.topDesc : category.desc
        })

        let message
        if (hasExhaustedAllTickets) {
          message = getMessage(ticketExhausted)
        } else {
          if (rankChange > 0) {
            message = getMessage(rankUp)
          } else if (rankChange < 0) {
            message = getMessage(rankDown)
          } else {
            message = getMessage(rankSame)
          }
        }
        rankUpdateModalConfig.messageItem.title = message.title
        rankUpdateModalConfig.messageItem.description = message.description
      }

      lastSeenRankUpdate.lastSeenModalPoints = self.userPoints
      lastSeenRankUpdate.lastSeenModalRank = self.userRank
      lastSeenRankUpdate.lastSeenRankUpdateModalTime = Date.now()

      await Storage.save(LAST_RANK_UPDATE_STORAGE_KEY, lastSeenRankUpdate, Device.isRelease)

      return rankUpdateModalConfig as ILeaderboardUpdateConfig
    }
    return
  },

  setHomePSLWidgetLayout: (layoutMap: LayoutRectangle): void => {
    self.homeWidgetLayout = { ...layoutMap }
  },

  // Corresponds to onScroll Event on LobbyHome and not PSLHome.
  onHomeScreenScroll: (currentScrollY: number, layoutHeight: number): void => {
    if (self.homeWidgetLayout?.height > 0 && layoutHeight) {
      const { height, y } = self.homeWidgetLayout
      if (currentScrollY + layoutHeight >= y && currentScrollY < y + height * 0.9) {
        if (!self.homeWidgetInFocus) {
          self.homeWidgetInFocus = true
        }
      } else if (self.homeWidgetInFocus) {
        self.homeWidgetInFocus = false
      }
    }
  },

  setLeaderBoard(leaderboard: IPSLLeaderBoard): void {
    self.leaderBoardEntries = leaderboard
  },

  setLeaderBoardSearchQuery(query: string): void{
    self.leaderBoardSearchQuery = query
  },

  setLeaderBoardSortingOrder(order: SortOrder): void{
    self.leaderBoardSortingOrder = order
  },

  sortLeaderBoard(leaderBoard: LeaderBoardItem[], order: SortOrder): LeaderBoardItem[] {
    if (order === 'ASC') {
      leaderBoard.sort((a, b) => Number(a.noOfGames) - Number(b.noOfGames))
    } else {
      leaderBoard.sort((a, b) => Number(b.noOfGames) - Number(a.noOfGames))
    }
    return leaderBoard
  }
})

const pslViews = (self: PSLModelType): IPSLViews => ({
  get isQualifierStarted(): boolean {
    return moment().isAfter(self.rootStore.AppStaticConfigStore.pslConfig?.qualifierStartDateTime)
  },

  get isQualifierEnded(): boolean {
    return moment().isAfter(self.rootStore.AppStaticConfigStore.pslConfig?.qualifierEndDateTime)
  },

  get isAuctionStarted(): boolean {
    return moment().isAfter(self.rootStore.AppStaticConfigStore.pslConfig?.auctionStartDateTime)
  },

  get isAuctionEnded(): boolean {
    return moment().isAfter(self.rootStore.AppStaticConfigStore.pslConfig?.auctionEndDateTime)
  },

  get latestOpenQualifier(): IPSLQualifier | undefined {
    const qualifier = self.qualifiersList?.find((qualifier: IPSLQualifier) =>
      ['LATE_REG', 'REGISTERING', 'ANNOUNCED'].includes(qualifier.status)
    )
    return qualifier
  },

  get widgetState(): PSL_WIDGET_STATE {
    if (!self.rootStore.AppStaticConfigStore?.pslConfig?.isEnabled || self.isAuctionEnded) return PSL_WIDGET_STATE.NONE
    if (!this.isQualifierEnded) {
      if (!self.rootStore.UserStore?.isKycDone && !self.userEligible) return PSL_WIDGET_STATE.KYC
      if (!self.userTickets?.isClaimed) return PSL_WIDGET_STATE.CLAIM_TICKET
      if (self.userTickets.completed === self.userTickets.total) return PSL_WIDGET_STATE.POST_QUALIFIER
      return PSL_WIDGET_STATE.QUALIFIER
    }
    if (self.isAuctionStarted) return PSL_WIDGET_STATE.WATCH_AUCTION
    return PSL_WIDGET_STATE.POST_QUALIFIER
  },

  get currentQualifierIndex(): number {
    const today = moment().startOf('day')
    const index = self.qualifiersList.findIndex((qualifier) => {
      const qualifierDate = moment(qualifier.startDate, 'M/DD/YYYY hh:mm:ss a').startOf('day')
      if (qualifierDate.isSameOrAfter(today)) {
        return today.diff(today, 'day') >= 0
      } else {
        return 0
      }
    })
    return index
  },

  get leaderboardData(): LeaderBoardItem[] {
    if (!self.leaderBoardSearchQuery){
      return self.sortLeaderBoard(self.leaderBoardEntries?.leaderBoard, self.leaderBoardSortingOrder)
    }

    const query = self.leaderBoardSearchQuery.toLowerCase()
    const result  = self.leaderBoardEntries?.leaderBoard.filter(item =>
      item.userName.toLowerCase().includes(query)
    )
    return self.sortLeaderBoard(result, self.leaderBoardSortingOrder)
  }
})

export const PSLModel = types
  .model<PSLModelType>('PSL')
  .extend<PSLModelType>(withRootStore)
  .volatile(() => initialState)
  .views(pslViews)
  .actions(pslActions)
