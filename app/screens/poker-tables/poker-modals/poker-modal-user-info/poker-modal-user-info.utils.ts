import {
  BadBeatSummaryData,
  InitialBadBeatSummaryData,
  InitialStatsData,
  NoteColorTags,
  NoteData,
  ScreenId,
  StatsData,
} from '../poker-modal-user-info/poker-modal-user-info.props'
import { GAME_TYPE, SNACKBAR_STATUS, ToasterPriority } from '@constants'
import { SHOTS_GAME_STATS_GAME_TYPE, ShotsGameStatsInterface, ShotsGameStatsUserData } from '@baazi-games/js-api-services/src/types'
import { CareerStatsInterface, CareerStatsType, DefaultCareerData, UserCareerStatsData } from '@models'

export const PokerModalUserInfoUtils = {

  getShotsGameType: (isTourney, isZoom, isAllInFold): SHOTS_GAME_STATS_GAME_TYPE => {
    return isTourney
      ? SHOTS_GAME_STATS_GAME_TYPE.TOURNAMENT
      : isZoom
        ? SHOTS_GAME_STATS_GAME_TYPE.ZOOM_GAME
        : isAllInFold ? SHOTS_GAME_STATS_GAME_TYPE.All_IN_OR_FOLD : SHOTS_GAME_STATS_GAME_TYPE.CASH
  },

  getGameStats: async (userIds: Array<any>, gameIds: Array<any>, isTourney: boolean = false, isZoom: boolean = false, isAllInFold: boolean = false, careerStore: any): Promise<StatsData> => {

    if (!userIds.length || !gameIds.length) {
      return InitialStatsData
    }

    const gameType = isTourney ? 'tournament' : isZoom ? 'zoom' : isAllInFold ? 'allin-fold' : 'cash'
    const myCareerStats = await careerStore.getMyCareerStats(gameType, userIds, gameIds, true)
    const data = myCareerStats?.[gameType]?.[userIds[0]]?.[gameIds[0]] || {}

    return {
      allin: data ? data['allin'] || 0 : 0,
      ats: data ? data['ats'] || 0 : 0,
      cbet: data ? data['cbet'] || 0 : 0,
      checkRaise: data ? data['checkRaise'] || 0 : 0,
      fold: data ? data['fold'] || 0 : 0,
      foldToCbet: data ? data['foldToCbet'] || 0 : 0,
      foldToThreeBet: data ? data['foldToThreeBet'] || 0 : 0,
      fta: data ? data['fta'] || 0 : 0,
      pfr: data ? data['pfr'] || 0 : 0,
      steal: data ? data['steal'] || 0 : 0,
      threeBet: data ? data['threeBet'] || 0 : 0,
      vpip: data ? data['vpip'] || 0 : 0,
      wsd: data ? data['wsd'] || 0 : 0,
      wtsd: data ? data['wtsd'] || 0 : 0,
    } as StatsData
  },

  getShotsGameStats: async (userIds: Array<any>, gameIds: Array<any>, isTourney: boolean = false, isZoom: boolean = false, isAllInFold: boolean = false, careerStore: any, period: number = 7): Promise<StatsData> => {

    if (!userIds.length || !gameIds.length) { return InitialStatsData }

    const gameType: SHOTS_GAME_STATS_GAME_TYPE = PokerModalUserInfoUtils.getShotsGameType(isTourney, isZoom, isAllInFold)
    const myCareerStats: ShotsGameStatsUserData = await careerStore.getShotsGameStats(gameType, userIds, gameIds, period, true)
    const data: ShotsGameStatsInterface = myCareerStats?.[userIds[0]]?.[gameIds[0]] || {} as ShotsGameStatsInterface

    return {
      allin: data ? data.allin || 0 : 0,
      ats: data ? data.ats || 0 : 0,
      cbet: data ? data.cbet || 0 : 0,
      checkRaise: data ? data.checkRaise || 0 : 0,
      fold: data ? data.fold || 0 : 0,
      foldToCbet: data ? data.foldToCbet || 0 : 0,
      foldToThreeBet: data ? data.foldToThreeBet || 0 : 0,
      fta: data ? data.fta || 0 : 0,
      pfr: data ? data.pfr || 0 : 0,
      steal: data ? data.steal || 0 : 0,
      threeBet: data ? data.threeBet || 0 : 0,
      vpip: data ? data.vpip || 0 : 0,
      wsd: data ? data.wsd || 0 : 0,
      wtsd: data ? data.wtsd || 0 : 0,
    } as StatsData
  },

  getCareerStats: async (userIds: Array<any>, careerStore: any): Promise<UserCareerStatsData> => {
    if (!userIds.length) { return DefaultCareerData }
    const result: CareerStatsInterface = await careerStore.getCareerStats(userIds, [CareerStatsType.TOP_SCORES_TOURNAMENT, CareerStatsType.RECENT_SCORES_TOURNAMENT, CareerStatsType.TOURNAMENT_CAREER_STATS, CareerStatsType.TOP_SCORES_CASH], true)
    return result?.[userIds[0]] || {} as UserCareerStatsData
  },

  getBadBeatSummary: async (userIds: Array<any>, bbcStore: any, gameHandsForRunScore = 10): Promise<BadBeatSummaryData> => {
    if (!userIds.length) {
      return InitialBadBeatSummaryData
    }

    const badBeatSummaryData = await bbcStore.getBadBeatSummaryData(userIds, gameHandsForRunScore)

    const data = badBeatSummaryData?.[userIds[0]] || {}

    return {
      showdownHands: data ? data['showdownHands'] || 0 : 0,
      badBeatsReceived: data ? data['badBeatsReceived'] || 0 : 0,
      badBeatsGiven: data ? data['badBeatsGiven'] || 0 : 0,
      runMeterValue: data ? data['runMeterValue'] || 0 : 1,
      showAnimation: true,
    } as BadBeatSummaryData
  },

  getNotes: (table, username, userId): NoteData => {
    const gameState = table?.c?.gameState
    const userInfo = table?.newGameEngine ? username : userId
    const note = gameState?.playerUserNotes ? gameState?.playerUserNotes[userInfo] : {}
    const { message = '', color = NoteColorTags[0] } = note || {}
    return {
      note: message,
      activeColorIndex: color ? NoteColorTags.findIndex(cl => color === cl) : 0
    }
  },

  saveNotes: async (table, seatId, newGameEngine, oldNote, oldColorIndex, note: string, color: string, toasterStore, username, userId, pokerTableStore): Promise<boolean> => {
    if (table) {
      const userInfo = newGameEngine ? username : userId
      const userNote = note === null ? oldNote : note
      const selectedColor = oldColorIndex ? NoteColorTags[oldColorIndex] : ''
      const noteColor = color === null ? selectedColor : color
      const response = await table?.c?.updatePlayerNotes(userInfo, userNote, noteColor)
      if (response?.success) {
        return true
      }
    }
    toasterStore.showSnackbar({
      id: ScreenId,
      status: SNACKBAR_STATUS.ERROR,
      error: 'pokerTable.playerNotesUpdateFail'
    }, { priority: ToasterPriority.HIGH })
    return false
  },

  getPlayerNotes: async (userIds: number[], pokerTableStore: any, gameType: GAME_TYPE): Promise<any> => {
    const response = await pokerTableStore.getPlayerNotes(userIds, gameType)
    const result = {}
    Object.keys(response)?.forEach((userId: string) => {
      const { note = '', color = NoteColorTags[0] } = response[userId] || {}
      result[userId] = {
        note,
        activeColorIndex: color ? NoteColorTags.findIndex(cl => color.toUpperCase() === cl.toUpperCase()) : 0
      }
    })
    return result
  },

  savePlayerNotes: async (oldNote: string, oldColorIndex: number, note: string, color: string, toasterStore: any, userId: number, pokerTableStore: any): Promise<boolean> => {
    const userNote = note === null ? oldNote : note
    const selectedColor = oldColorIndex ? NoteColorTags[oldColorIndex] : ''
    const noteColor = color === null ? selectedColor : color
    const response = await pokerTableStore.updatePlayerNotes(userId, userNote, noteColor)
    if (response?.success) {
      return true
    }
    toasterStore.showSnackbar({
      id: ScreenId,
      status: SNACKBAR_STATUS.ERROR,
      error: 'pokerTable.playerNotesUpdateFail'
    }, { priority: ToasterPriority.HIGH })
    return false
  },
}
