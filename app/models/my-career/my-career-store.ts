import { flow, types } from 'mobx-state-tree'

import { DIALOG_STATE } from '@constants'
import {
  Api,
  API_OK,
  ErrorHandler,
  getOFPStatsKey,
  getPokerStatsKey,
  SHOTS_GAME_STATS_GAME_TYPE,
  ShotsGameStatsRequest,
  ShotsGameStatsUserData,
  ShotsOFPGameStatsRequest,
  ShotsOFPGameStatsUserData,
} from '@services'
import { withRootStore } from '../../models/extensions/with-root-store'

const CACHE_MAX_AGE = 20 * 60 * 1000
const CACHE_MAX_AGE_STATS_OFP = 5 * 60 * 1000
const CACHE_MAX_AGE_STATS_POKER = 5 * 60 * 1000

export enum CareerStatsType {
  TOP_SCORES_TOURNAMENT = 'top_scores',
  RECENT_SCORES_TOURNAMENT = 'recent_activities',
  TOURNAMENT_CAREER_STATS = 'tournament_lifetime_details',
  TOP_SCORES_CASH = 'top_scores_cash',
}

export interface WinnersPayload {
  winner_id: number[]
  info_params: CareerStatsType[]
}

export interface CashScoreInterface {
  bigBlind: number
  win: number
  tableCards: string[]
  tableCardsRIT: string[]
  isRIT: boolean
  playerCards: string[]
  winType: string[]
  winResultType: string[]
  date: string
}

export interface TournamentScoreInterface {
  date: string
  prize: number
  rank: number
  tournamentName: string
  prizeCoinTypeId: number
}

export interface UserCareerStatsData {
  userName: string
  fullName: string
  image: number
  mobile: string
  location: string
  regDate: string
  totalWinnings: number
  tournamentsWon: number
  tournamentsCashed: number
  tournamentsPlayed: number
  topScores: TournamentScoreInterface[]
  recentActivities: TournamentScoreInterface[]
  topScoresCash: CashScoreInterface[]
}

export interface CareerStatsInterface {
  [user_id: string]: UserCareerStatsData
}

export const DefaultCareerData: UserCareerStatsData = {
  userName: '',
  fullName: '',
  image: 1,
  mobile: '',
  location: '',
  regDate: '',
  totalWinnings: 0,
  tournamentsWon: 0,
  tournamentsCashed: 0,
  tournamentsPlayed: 0,
  recentActivities: [],
  topScoresCash: [],
  topScores: [],
}

export const MyCareerModel = types
  .model('MyCareer')
  .extend(withRootStore)
  .volatile(() => ({
    isStatsLoading: {
      cash: true,
      tournament: true,
    },
    data: {
      cash: {},
      tournament: {},
    },
    filter: {},
    noStatisticFound: false,
    statsLoadingUsers: {},
    winnersData: {},
    ofpUserStats: {},
    pokerUserStats: {},
  }))
  .actions((self) => ({
    setStatsLoading: (gameType: string, value: boolean) => {
      self.isStatsLoading = { ...self.isStatsLoading, [gameType]: value }
    },
    pushLoadingUsers: (userIds: any, gameType: string) => {
      userIds.forEach(userId => {
        if (!self.statsLoadingUsers[userId]) {
          self.statsLoadingUsers = { ...self.statsLoadingUsers, [userId]: { [gameType]: true } }
        } else {
          self.statsLoadingUsers = { ...self.statsLoadingUsers, [userId]: { ...self.statsLoadingUsers[userId], [gameType]: true } }
        }
      })
    }
  }))
  .actions((self) => ({
    setFilter: (gameType: string, miniGameType: number) => {
      self.filter = { ...self.filter, [gameType]: miniGameType }
    },

    getMyCareerStats: flow(function* (gameType: string, userIds: any, miniGameType = [], noToaster = false) {
      try {
        userIds = userIds.filter(userId => userId)
        if (userIds?.length) {
          const payload = { gameType, userId: userIds.join(), miniGameType: miniGameType.join() }

          self.setStatsLoading(gameType, true)
          const { msg } = yield Api.getMyCareerStats(payload)
          const { userData } = msg
          self.data[gameType] = userData || {}
          self.noStatisticFound = false
          self.setStatsLoading(gameType, false)
          self.pushLoadingUsers(userIds, gameType)
        }
        return self.data
      } catch (error) {
        self.data[gameType] = {}
        self.noStatisticFound = [121, 103].includes(error.code)
        if (!noToaster) {
          if (error.code === 121) {
            self.rootStore.ToasterStore.showDialog({
              status: DIALOG_STATE.NONE,
              header: 'accountApi.noCareerStatisticsFoundHeader',
              message: 'accountApi.noCareerStatisticsFoundMessage',
            })
          } else {
            self.rootStore.onApiError({ error, defaultError: 'getMyCareerStatsFailed', sentryLogText: 'getMyCareerStats' })
          }
        }
        self.setStatsLoading(gameType, false)
        return self.data
      }
    }),

    getShotsOFPGameStats: flow(function* (userIds: Array<number>, fantasyGroupIds: Array<number> = [], period = 7) {
      try {
        if (userIds?.length && fantasyGroupIds?.length) {
          const nonCacheUsers: Array<number> = userIds.filter(userId => {
            if (userId) {
              return fantasyGroupIds.find(fantasyGroupId => {
                const ofpStatsKey = getOFPStatsKey(userId, fantasyGroupId, period)
                if (!self.ofpUserStats[ofpStatsKey]) {
                  return true
                } else {
                  if (Date.now() > self.ofpUserStats[ofpStatsKey].timestamp + CACHE_MAX_AGE_STATS_OFP) {
                    return true
                  } else {
                  }
                }
                return false
              })
            }
            return false
          })

          if (nonCacheUsers.length) {
            const payload: ShotsOFPGameStatsRequest = { userIds: nonCacheUsers, fantasyGroupIds, period }
            const { kind, msg } = yield Api.getShotsOFPGameStats(payload)
            if (kind === API_OK) {
              const userData: ShotsOFPGameStatsUserData = (msg?.userData) || {}
              if (userData) {
                self.ofpUserStats = { ...self.ofpUserStats, ...userData }
              }
            }
          }
        }
      } catch (error) {
        ErrorHandler.log(`MyCareerStore::getShotsOFPGameStats error: ${error}`)
      }
      return self.ofpUserStats as ShotsOFPGameStatsUserData
    }),

    getShotsPokerGameStats: flow(function* (gameType: SHOTS_GAME_STATS_GAME_TYPE, userIds: Array<number>, miniGameTypeIds: Array<number> = [], period = 7) {
      try {
        if (userIds?.length && miniGameTypeIds?.length) {
          const nonCacheUsers: Array<number> = userIds.filter(userId => {
            if (userId) {
              return miniGameTypeIds.find(miniGameTypeId => {
                const pokerStatsKey = getPokerStatsKey(gameType, userId, miniGameTypeId, period)
                if (!self.pokerUserStats[pokerStatsKey]) {
                  return true
                } else {
                  if (Date.now() > self.pokerUserStats[pokerStatsKey].timestamp + CACHE_MAX_AGE_STATS_POKER) {
                    return true
                  } else {
                  }
                }
                return false
              })
            }
            return false
          })

          if (nonCacheUsers.length) {
            const payload: ShotsGameStatsRequest = { gameType, userIds: nonCacheUsers, miniGameTypeIds, period }
            const { kind, msg } = yield Api.getShotsGameStats(payload)
            if (kind === API_OK) {
              const userData: ShotsGameStatsUserData = (msg?.userData) || {}
              if (userData) {
                self.pokerUserStats = { ...self.pokerUserStats, ...userData }
              }
            }
          }
        }
      } catch (error) {
        ErrorHandler.log(`MyCareerStore::getShotsPokerGameStats error: ${error}`)
      }
      return self.pokerUserStats as ShotsGameStatsUserData
    }),

    getCareerStats: flow(function* (userIds: number[], careerStatsTypes: CareerStatsType[]) {
      const finalData: CareerStatsInterface = {}

      const userIdsToFetch: number[] = userIds.filter(userId => {
        let shouldFetch = false
        careerStatsTypes.forEach(infoParam => {
          const lastUpdated = self.winnersData?.[userId]?.lastUpdated?.[infoParam] || 0
          shouldFetch = shouldFetch || Date.now() - lastUpdated > CACHE_MAX_AGE
        })
        if (!shouldFetch) {
          finalData[userId] = self.winnersData[userId]
        }
        return shouldFetch
      })

      if (userIdsToFetch?.length) {
        const payload: WinnersPayload = { winner_id: userIdsToFetch, info_params: [] }
        if (careerStatsTypes?.length) payload.info_params = careerStatsTypes
        try {
          const { msg } = yield Api.getWinnersData(payload)
          const winnerUsersData = msg?.winnerUsersData
          if (winnerUsersData) {
            Object.keys(winnerUsersData).forEach(userId => {
              const recentActivities: TournamentScoreInterface[] = winnerUsersData[userId]?.recentActivities?.map(tournament => {
                return {
                  date: tournament.date || '',
                  prize: tournament.prize || 0,
                  rank: tournament.rank || 0,
                  tournamentName: tournament.tournamentName || '',
                  prizeCoinTypeId: tournament.prizeCoinTypeId || 1,
                } as TournamentScoreInterface
              })
              const topScores: TournamentScoreInterface[] = winnerUsersData[userId]?.topScores?.map(tournament => {
                return {
                  date: tournament.date || '',
                  prize: tournament.prize || 0,
                  rank: tournament.rank || 0,
                  tournamentName: tournament.tournamentName || '',
                  prizeCoinTypeId: tournament.prizeCoinTypeId || 1,
                } as TournamentScoreInterface
              })
              const topScoresCash: CashScoreInterface[] = winnerUsersData[userId]?.topScoresCash?.map(cash => {
                return {
                  bigBlind: cash.bigBlind || 1,
                  win: cash.win || 0,
                  tableCards: cash.tableCards || [],
                  tableCardsRIT: cash.tableCardsRIT || [],
                  isRIT: cash.isRIT || false,
                  playerCards: cash.playerCards || [],
                  winType: cash.winType || [],
                  winResultType: cash.winResultType || [],
                  date: cash.date || '',
                } as CashScoreInterface
              })

              finalData[userId] = {
                userName: winnerUsersData[userId].userName || '',
                fullName: winnerUsersData[userId].fullName || '',
                image: winnerUsersData[userId].image || 0,
                mobile: winnerUsersData[userId].mobile || '',
                location: winnerUsersData[userId].location || '',
                regDate: winnerUsersData[userId].regDate || '',
                totalWinnings: winnerUsersData[userId].totalWinnings || 0,
                tournamentsWon: winnerUsersData[userId].tournamentsWon || 0,
                tournamentsCashed: winnerUsersData[userId].tournamentsCashed || 0,
                tournamentsPlayed: winnerUsersData[userId].tournamentsPlayed || 0,
                topScores,
                recentActivities,
                topScoresCash,
              }
              if (self.winnersData[userId]) {
                self.winnersData = { ...self.winnersData, [userId]: { ...self.winnersData[userId], ...finalData[userId] } }
              } else {
                self.winnersData = { ...self.winnersData, [userId]: finalData[userId] }
              }
            })
          }
        } catch (error) {
          ErrorHandler.log(`Error in getCareerStats error - ${error}`)
        }
      }
      return finalData
    }),
  }))
