import {
  Api,
  API_OK,
  CareerStatsInterface,
  CareerStatsType,
  CashScoreInterface,
  ErrorHandler,
  getOFPStatsKey,
  getPokerStatsKey,
  ICareerStatsLastUpdated,
  SHOTS_GAME_STATS_GAME_TYPE,
  ShotsGameStatsRequest,
  ShotsGameStatsUserData,
  ShotsOFPGameStatsRequest,
  ShotsOFPGameStatsUserData,
  TournamentScoreInterface,
  UserCareerStatsData,
  WinnersDataRequest
} from '@services'
import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../../models/extensions/with-root-store'

const CACHE_MAX_AGE = 20 * 60 * 1000
const CACHE_MAX_AGE_STATS_OFP = 5 * 60 * 1000
const CACHE_MAX_AGE_STATS_POKER = 5 * 60 * 1000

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
  skillScore: 0,
  finalTables: 0,
  biggestScore: 0,
  recentActivities: [],
  topScoresCash: [],
  topScores: []
}

export const MyCareerModel = types
  .model('MyCareer')
  .extend(withRootStore)
  .volatile(() => ({
    winnersData: {},
    ofpUserStats: {},
    pokerUserStats: {}
  }))
  .props({
    showGameTournamentCareerTip: types.optional(types.boolean, true)
  })
  .actions((self) => ({
    getShotsOFPGameStats: flow(function *(userIds: Array<number>, fantasyGroupIds: Array<number> = [], period = 7) {
      try {
        if (userIds?.length && fantasyGroupIds?.length) {
          const nonCacheUsers: Array<number> = userIds.filter((userId) => {
            if (userId) {
              return fantasyGroupIds.find((fantasyGroupId) => {
                const ofpStatsKey = getOFPStatsKey(userId, fantasyGroupId, period)
                if (!self.ofpUserStats[ofpStatsKey]) {
                  return true
                } else {
                  if (Date.now() > self.ofpUserStats[ofpStatsKey].timestamp + CACHE_MAX_AGE_STATS_OFP) {
                    return true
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
              const userData: ShotsOFPGameStatsUserData = msg?.userData || {}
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

    getShotsPokerGameStats: flow(function *(
      gameType: SHOTS_GAME_STATS_GAME_TYPE,
      userIds: Array<number>,
      miniGameTypeIds: Array<number> = [],
      period = 7
    ) {
      try {
        if (userIds?.length && miniGameTypeIds?.length) {
          const nonCacheUsers: Array<number> = userIds.filter((userId) => {
            if (userId) {
              return miniGameTypeIds.find((miniGameTypeId) => {
                const pokerStatsKey = getPokerStatsKey(gameType, userId, miniGameTypeId, period)
                if (!self.pokerUserStats[pokerStatsKey]) {
                  return true
                } else {
                  if (Date.now() > self.pokerUserStats[pokerStatsKey].timestamp + CACHE_MAX_AGE_STATS_POKER) {
                    return true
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
              const userData: ShotsGameStatsUserData = msg?.userData || {}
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

    getCareerStats: flow(function *(userIds: number[], careerStatsTypes: CareerStatsType[]) {
      const finalData: CareerStatsInterface = {}

      const userIdsToFetch: number[] = userIds.filter((userId) => {
        let shouldFetch = false
        careerStatsTypes.forEach((infoParam) => {
          const lastUpdated = self.winnersData?.[userId]?.lastUpdated?.[infoParam] || 0
          shouldFetch = shouldFetch || Date.now() - lastUpdated > CACHE_MAX_AGE
        })
        if (!shouldFetch) {
          finalData[userId] = self.winnersData[userId]
        }
        return shouldFetch
      })

      if (userIdsToFetch?.length && careerStatsTypes?.length) {
        const payload: WinnersDataRequest = { userIds: userIdsToFetch, careerStatsTypes: careerStatsTypes }
        try {
          const { msg } = yield Api.getWinnersData(payload)
          const winnerUsersData: CareerStatsInterface = msg?.winnerUsersData as CareerStatsInterface
          if (winnerUsersData) {
            Object.keys(winnerUsersData).forEach((userId) => {
              const recentActivities: TournamentScoreInterface[] = winnerUsersData[userId]?.recentActivities?.map(
                (tournament) =>
                  ({
                    date: tournament.date || '',
                    prize: tournament.prize || 0,
                    rank: tournament.rank || 0,
                    tournamentName: tournament.tournamentName || '',
                    prizeCoinTypeId: tournament.prizeCoinTypeId || 1
                  }) as TournamentScoreInterface
              )
              const topScores: TournamentScoreInterface[] = winnerUsersData[userId]?.topScores?.map(
                (tournament) =>
                  ({
                    date: tournament.date || '',
                    prize: tournament.prize || 0,
                    rank: tournament.rank || 0,
                    tournamentName: tournament.tournamentName || '',
                    prizeCoinTypeId: tournament.prizeCoinTypeId || 1
                  }) as TournamentScoreInterface
              )
              const topScoresCash: CashScoreInterface[] = winnerUsersData[userId]?.topScoresCash?.map(
                (cash) =>
                  ({
                    bigBlind: cash.bigBlind || 1,
                    win: cash.win || 0,
                    tableCards: cash.tableCards || [],
                    tableCardsRIT: cash.tableCardsRIT || [],
                    isRIT: cash.isRIT || false,
                    playerCards: cash.playerCards || [],
                    winType: cash.winType || [],
                    winResultType: cash.winResultType || [],
                    date: cash.date || ''
                  }) as CashScoreInterface
              )

              const lastUpdated: ICareerStatsLastUpdated = {}
              if (winnerUsersData[userId].lastUpdated?.tournament_lifetime_details) {
                lastUpdated.tournament_lifetime_details = winnerUsersData[userId].lastUpdated?.tournament_lifetime_details
              }
              if (winnerUsersData[userId].lastUpdated?.tournament_lifetime_details) {
                lastUpdated.recent_activities = winnerUsersData[userId].lastUpdated?.recent_activities
              }
              if (winnerUsersData[userId].lastUpdated?.tournament_lifetime_details) {
                lastUpdated.top_scores = winnerUsersData[userId].lastUpdated?.top_scores
              }
              if (winnerUsersData[userId].lastUpdated?.tournament_lifetime_details) {
                lastUpdated.top_scores_cash = winnerUsersData[userId].lastUpdated?.top_scores_cash
              }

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
                skillScore: winnerUsersData[userId].skillScore || 0,
                finalTables: winnerUsersData[userId].finalTables || 0,
                biggestScore: winnerUsersData[userId].biggestScore || 0,
                topScores,
                recentActivities,
                topScoresCash,
                lastUpdated
              } as UserCareerStatsData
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
    })
  }))
