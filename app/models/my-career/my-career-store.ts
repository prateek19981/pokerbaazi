import { CareerStatsFilterType } from '@baazi-games/js-api-services/src/types/poker-shots-api-types.ts'
import { Logger } from '@baazi-games/rn-services-logger'
import {
  Api,
  API_OK,
  CareerStatsInterface,
  CareerStatsType,
  CashScoreInterface,
  getOFPStatsKey,
  getPokerStatsKey,
  ICareerStatsLastUpdated,
  ISkillScoreLeaderboardData,
  IPOYWinningsStats,
  SHOTS_GAME_STATS_GAME_TYPE,
  ShotsGameStatsRequest,
  ShotsGameStatsUserData,
  ShotsOFPGameStatsRequest,
  ShotsOFPGameStatsUserData,
  TournamentScoreInterface,
  UserPOYWinningsStatsData,
  UserCareerStatsData
} from '@services'
import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../../models/extensions/with-root-store'

const CACHE_MAX_AGE = 20 * 60 * 1000
const CACHE_MAX_AGE_STATS_OFP = 5 * 60 * 1000
const CACHE_MAX_AGE_STATS_POKER = 5 * 60 * 1000

export const DefaultCareerData: UserCareerStatsData = {
  activeStatus: false,
  bronzeMedals: 0,
  goldMedals: 0,
  npsYear: '',
  silverMedals: 0,
  totalMedals: 0,
  userId: 0,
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
  skillScoreRank: 0,
  skillScoreROI: 0,
  skillScoreITM: 0,
  skillScoreFT: 0,
  skillScoreFirstRank: 0,
  skillScoreCashes: 0,
  skillScoreBiggestScore: 0,
  finalTables: 0,
  biggestScore: 0,
  recentActivities: [],
  topScoresCash: [],
  topScores: [],
  skillScoreTournamentPlayed: 0,
  skillScoreTPlayedPercentile: 0,
  skillScoreRankDiff: 0,
  skillScoreScoreDiff: 0
}

export const DefaultPOYWinningsStats: UserPOYWinningsStatsData = {
  userId: 0,
  totalWinnings: 0,
  skillScore: 0,
  skillScoreRank: 0
}

export const MyCareerModel = types
  .model('MyCareer')
  .extend(withRootStore)
  .volatile(() => ({
    winnersData: {},
    ofpUserStats: {},
    pokerUserStats: {},
    skillScoreSearchUsers: [] as Array<ObjectType>,
    offset: 0,
    skillScoreSearchUsersTotalCount: 0,
    NPSStaticData: {},
    NPSFilters: [],
    NPSSelectedFilter: 'All'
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
        Logger.error(`MyCareerStore::getShotsOFPGameStats error: ${error}`, error)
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
        self.rootStore.onApiError({ error, defaultError: 'getMyCareerStatsFailed', sentryLogText: 'getShotsPokerGameStats' })
        Logger.error(`MyCareerStore::getShotsPokerGameStats error: ${error}`, error)
      }
      return self.pokerUserStats as ShotsGameStatsUserData
    }),

    getCareerStats: flow(function *(
      userIds: number[],
      filter: string, // 'all-time', 'nps', or 'poy'
      careerStatsTypes: CareerStatsType[],
      npsYear?: string, // Optional, used only for NPS
      forceRefresh = false
    ) {

      let userIdsToFetch: number[] = userIds

      const finalData: Record<string, CareerStatsInterface> = {
        [CareerStatsFilterType.ALL_TIME]: {},
        [CareerStatsFilterType.NPS]: {},
        [CareerStatsFilterType.POY25]: {}
      }

      if (!forceRefresh) {
        userIdsToFetch = userIds.filter((userId) => {
          let shouldFetch = false
          careerStatsTypes.forEach((infoParam) => {
            const lastUpdated = self.winnersData?.[filter]?.[userId]?.lastUpdated?.[infoParam] || 0
            shouldFetch = shouldFetch || Date.now() - lastUpdated > CACHE_MAX_AGE
          })
          if (!shouldFetch) {
            finalData[filter][userId] = self.winnersData[filter]?.[userId]
          }
          return shouldFetch
        })
      }

      if ((userIdsToFetch.length && careerStatsTypes.length) || forceRefresh){
        try {
          let payload = {}
          let apiCall

          switch (filter) {
            case CareerStatsFilterType.NPS:
              payload = {
                userIds: userIdsToFetch,
                npsYear: npsYear
              }
              apiCall = Api.getNPSCareer
              break

            case CareerStatsFilterType.POY25:
              payload = {
                userIds: userIdsToFetch,
                isPOY: true
              }
              apiCall = Api.getWinnersData
              break

            case CareerStatsFilterType.ALL_TIME:
              payload = {
                userIds: userIdsToFetch,
                careerStatsTypes: careerStatsTypes
              }
              apiCall = Api.getWinnersData
              break
          }

          const { msg } = yield apiCall(payload)

          let winnerUsersData: CareerStatsInterface
          if (CareerStatsFilterType.NPS === filter) {
            const { userStats = {}, staticData = {}, filters = [], selectedFilter = 'All' } = msg.npsCareerStats
            winnerUsersData = userStats as CareerStatsInterface
            self.NPSStaticData = staticData
            self.NPSFilters = filters
            self.NPSSelectedFilter = selectedFilter
          } else {
            winnerUsersData = msg?.winnerUsersData as CareerStatsInterface
          }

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

              const lastUpdated: ICareerStatsLastUpdated = {
                tournament_lifetime_details: winnerUsersData[userId].lastUpdated?.tournament_lifetime_details || 0,
                recent_activities: winnerUsersData[userId].lastUpdated?.recent_activities || 0,
                top_scores: winnerUsersData[userId].lastUpdated?.top_scores || 0,
                top_scores_cash: winnerUsersData[userId].lastUpdated?.top_scores_cash || 0
              }

              // Store data inside the specific filter key
              finalData[filter][userId] = {
                userId: winnerUsersData[userId].userId,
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
                skillScoreRank: winnerUsersData[userId].skillScoreRank || 0,
                skillScoreROI: winnerUsersData[userId].skillScoreROI || 0,
                skillScoreITM: winnerUsersData[userId].skillScoreITM || 0,
                skillScoreFT: winnerUsersData[userId].skillScoreFT || 0,
                skillScoreFirstRank: winnerUsersData[userId].skillScoreFirstRank || 0,
                skillScoreCashes: winnerUsersData[userId].skillScoreCashes || 0,
                skillScoreBiggestScore: winnerUsersData[userId].skillScoreBiggestScore || 0,
                finalTables: winnerUsersData[userId].finalTables || 0,
                biggestScore: winnerUsersData[userId].biggestScore || 0,
                skillScoreRankDiff: winnerUsersData[userId].skillScoreRankDiff || 0,
                skillScoreScoreDiff: winnerUsersData[userId].skillScoreScoreDiff || 0,
                skillScoreTournamentPlayed: winnerUsersData[userId].skillScoreTournamentPlayed || 0,
                skillScoreTPlayedPercentile: winnerUsersData[userId].skillScoreTPlayedPercentile || 0,
                // NPS Specific Keys
                activeStatus: winnerUsersData[userId].activeStatus,
                npsYear: winnerUsersData[userId].npsYear || '',
                totalMedals: winnerUsersData[userId].totalMedals || 0,
                goldMedals: winnerUsersData[userId].goldMedals,
                silverMedals: winnerUsersData[userId].silverMedals,
                bronzeMedals: winnerUsersData[userId].bronzeMedals,
                topScores,
                recentActivities,
                topScoresCash,
                lastUpdated
              }

              // Update self.winnersData
              self.winnersData = {
                ...self.winnersData,
                [filter]: {
                  ...(self.winnersData[filter] || {}),
                  [userId]: finalData[filter][userId]
                }
              }
            })
          }
        } catch (error) {
          self.rootStore.onApiError({ error, defaultError: 'getCareerStats', sentryLogText: 'getShotsPokerGameStats' })
          Logger.error(`Error in getCareerStats error - ${error}`, error)
        }
      }
      return finalData[filter]
    }),

    getPOYWinningsStats: flow(function *(userIds: number[]) {
      if (userIds?.length) {
        try {
          const { msg } = yield Api.getPOYWinningsStats({ userIds })
          const usersData: IPOYWinningsStats = msg?.usersData as IPOYWinningsStats
          if (usersData) {
            return usersData
          }
        } catch (error) {
          self.rootStore.onApiError({ error, defaultError: 'getPOYWinningsStats', sentryLogText: 'getPOYWinningsStats' })
          Logger.error(`Error in getPOYWinningsStats error - ${error}`, error)
        }
      }
      return { [0]: { ...DefaultPOYWinningsStats } } as IPOYWinningsStats
    }),

    getSkillScoreLeaderboardData: flow(function *() {
      try {
        const { msg } = yield Api.getSkillScoreLeaderboardData()
        return msg?.skillScoreLeaderboardData as ISkillScoreLeaderboardData
      } catch (error) {
        Logger.error(`Error in getCareerStats error - ${error}`, error)
      }
      return undefined
    }),

    getSkillScoreSearchDetails: flow(function *(offset = 0, searchVal = '') {
      try {
        if (offset) {
          self.offset = self.offset + offset
        } else {
          self.offset = offset
        }
        const payload = { offset: self.offset, limit: 20, query: searchVal }
        let result: { msg: { skillScoreSearchedDetails: { skillScoreSearchedResult: []; totalCount: 0 } } }

        if (searchVal.length === 0 || searchVal.length >= 3) {
          result = yield Api.getSkillScoreSearchDetails(payload)
        } else {
          result = { msg: { skillScoreSearchedDetails: { skillScoreSearchedResult: [], totalCount: 0 } } }
        }
        const { skillScoreSearchedResult = [], totalCount = 0 } = result?.msg?.skillScoreSearchedDetails || {}
        self.skillScoreSearchUsersTotalCount = totalCount as number
        if (self.offset === 0) {
          self.skillScoreSearchUsers = skillScoreSearchedResult as Array<ObjectType>
        } else {
          self.skillScoreSearchUsers.push(...skillScoreSearchedResult)
        }
      } catch (error) {
        self.skillScoreSearchUsersTotalCount = 0
        Logger.error(`Error in getSkillScoreSearchDetails error - ${error}`, error)
        self.rootStore.onApiError({})
      }
    }),

    clearSkillSearch: (): void => {
      self.skillScoreSearchUsers = []
      self.skillScoreSearchUsersTotalCount = 0
      self.offset = 0
    }
  }))
