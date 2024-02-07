import {
  BadBeatSummaryData,
  CareerData,
  InitialBadBeatSummaryData,
  InitialCareerData,
  InitialStatsData,
  NoteColorTags,
  NoteData,
  ScreenId,
  StatsData,
} from '../poker-modal-user-info/poker-modal-user-info.props'
import { SNACKBAR_STATUS, ToasterPriority } from '@constants'

export const PokerModalUserInfoUtils = {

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

  getCareerStats: async (userIds: Array<any>, isTourney, winnersStore: any): Promise<CareerData> => {

    if (!userIds.length || !isTourney) {
      return InitialCareerData
    }

    const result = await winnersStore.fetchWinnerDetails(userIds, ['tournament_lifetime_details'], true)
    const data = result?.[userIds[0]] || {}

    return {
      totalWinnings: data ? data['totalWinnings'] || 0 : 0,
      tournamentsCashed: data ? data['tournamentsCashed'] || 0 : 0,
      tournamentsWon: data ? data['tournamentsWon'] || 0 : 0,
      tournamentsPlayed: data ? data['tournamentsPlayed'] || 0 : 0,
    } as CareerData
  },

  getBadBeatSummary: async (userIds: Array<any>, bbcStore: any, gameHandsForRunScore = 10): Promise<BadBeatSummaryData> => {
    if (!userIds.length) {
      return InitialBadBeatSummaryData
    }

    const badBeatSummaryData = await bbcStore.getBadBeatSummaryData(userIds, gameHandsForRunScore)

    const data = badBeatSummaryData?.[userIds[0]] || {}

    let runMeterValue = data ? data['runMeterValue'] || 1 : 1
    runMeterValue = Math.round(Number(runMeterValue) * 10) / 10

    return {
      showdownHands: data ? data['showdownHands'] || 0 : 0,
      badBeatsReceived: data ? data['badBeatsReceived'] || 0 : 0,
      badBeatsGiven: data ? data['badBeatsGiven'] || 0 : 0,
      runMeterValue,
      showAnimation: true,
    } as BadBeatSummaryData
  },

  getNotes: (table, username, userId): NoteData => {
    const gameState = table?.c?.gameState
    const userInfo = table?.newGameEngine ? username : userId
    const note = gameState?.playerUserNotes[userInfo]
    const { message = '', color = NoteColorTags[0] } = note || {}
    return {
      note: message,
      activeColorIndex: color ? NoteColorTags.findIndex(cl => color === cl) : 0
    }
  },

  saveNotes: async (table, seatId, newGameEngine, oldNote, oldColorIndex, note: string, color: string, toasterStore, username, userId): Promise<boolean> => {
    if (table) {
      const userInfo = newGameEngine ? username : userId
      const userNote = note === null && newGameEngine ? oldNote : note
      const selectedColor = oldColorIndex ? NoteColorTags[oldColorIndex] : ''
      const noteColor = color === null && newGameEngine ? selectedColor : color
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
  }

}
