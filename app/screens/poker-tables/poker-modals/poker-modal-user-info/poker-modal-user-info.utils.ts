import {
  BadBeatSummaryData,
  InitialBadBeatSummaryData,
  InitialOFPStatsData,
  InitialStatsData,
  NoteColorTags,
  NoteData,
  ScreenId,
} from '../poker-modal-user-info/poker-modal-user-info.props'
import { GAME_TYPE, SNACKBAR_STATUS, ToasterPriority } from '@constants'
import {
  getOFPStatsKey,
  getPokerStatsKey,
  SHOTS_GAME_STATS_GAME_TYPE,
  ShotsGameStatsInterface,
  ShotsGameStatsUserData,
  ShotsOFPGameStatsInterface,
  ShotsOFPGameStatsUserData,
} from '@services'
import { CareerStatsInterface, CareerStatsType, DefaultCareerData, StoreRef, UserCareerStatsData } from '@models'

export const PokerModalUserInfoUtils = {

  getShotsGameType: (isTourney, isZoom, isAllInFold): SHOTS_GAME_STATS_GAME_TYPE => {
    return isTourney
      ? SHOTS_GAME_STATS_GAME_TYPE.TOURNAMENT
      : isZoom
        ? SHOTS_GAME_STATS_GAME_TYPE.ZOOM_GAME
        : isAllInFold ? SHOTS_GAME_STATS_GAME_TYPE.All_IN_OR_FOLD : SHOTS_GAME_STATS_GAME_TYPE.CASH
  },

  getShotsGameStats: async (userIds: Array<number>, miniGameTypeIds: Array<number>, isTourney: boolean = false, isZoom: boolean = false, isAllInFold: boolean = false, period: number = 7): Promise<ShotsGameStatsInterface> => {

    if (!userIds.length || !miniGameTypeIds.length) { return InitialStatsData }

    const gameType: SHOTS_GAME_STATS_GAME_TYPE = PokerModalUserInfoUtils.getShotsGameType(isTourney, isZoom, isAllInFold)
    const myCareerStats: ShotsGameStatsUserData = await StoreRef.store.MyCareerStore.getShotsPokerGameStats(gameType, userIds, miniGameTypeIds, period, true)
    const pokerStatsKey = getPokerStatsKey(gameType, userIds[0], miniGameTypeIds[0], period)
    const data: ShotsGameStatsInterface = myCareerStats?.[pokerStatsKey] || {} as ShotsGameStatsInterface

    return {
      allin: data?.allin || 0,
      ats: data?.ats || 0,
      cbet: data?.cbet || 0,
      checkRaise: data?.checkRaise || 0,
      fold: data?.fold || 0,
      foldToCbet: data?.foldToCbet || 0,
      foldToThreeBet: data?.foldToThreeBet || 0,
      fta: data?.fta || 0,
      pfr: data?.pfr || 0,
      steal: data?.steal || 0,
      threeBet: data?.threeBet || 0,
      vpip: data?.vpip || 0,
      wsd: data?.wsd || 0,
      wtsd: data?.wtsd || 0,
      timestamp: data?.timestamp || 0
    } as ShotsGameStatsInterface
  },

  getShotsOFPGameStats: async (userIds: Array<number>, fantasyGroupIds: Array<number>, period: number = 7): Promise<ShotsOFPGameStatsInterface> => {

    if (!userIds.length || !fantasyGroupIds.length) { return InitialOFPStatsData }

    const myCareerStats: ShotsOFPGameStatsUserData = await StoreRef.store.MyCareerStore.getShotsOFPGameStats(userIds, fantasyGroupIds, period, true)
    const ofpStatsKey = getOFPStatsKey(userIds[0], fantasyGroupIds[0], period)
    const data: ShotsOFPGameStatsInterface = myCareerStats?.[ofpStatsKey] || {} as ShotsOFPGameStatsInterface

    return {
      totalHandsPlayed: data?.totalHandsPlayed || 0,
      rph: data?.rph || 0,
      fantasyAAPercent: data?.fantasyAAPercent || 0,
      fantasyKKPercent: data?.fantasyKKPercent || 0,
      fantasyQQPercent: data?.fantasyQQPercent || 0,
      fantasyTOKPercent: data?.fantasyTOKPercent || 0,
      fantasyPercent: data?.fantasyPercent || 0,
      refantasyPercent: data?.refantasyPercent || 0,
      foulPercent: data?.foulPercent || 0,
      timestamp: data?.timestamp || 0
    } as ShotsOFPGameStatsInterface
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
