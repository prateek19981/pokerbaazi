import { SNACKBAR_STATUS, ToasterPriority } from '@constants'
import { DefaultCareerData, DefaultPOYWinningsStats, StoreRef } from '@models'
import {
  CareerStatsInterface,
  CareerStatsType,
  CareerStatsFilterType,
  getOFPStatsKey,
  getPokerStatsKey,
  ISkillScoreLeaderboardData,
  SHOTS_GAME_STATS_GAME_TYPE,
  ShotsGameStatsInterface,
  ShotsGameStatsUserData,
  ShotsOFPGameStatsInterface,
  ShotsOFPGameStatsUserData,
  IPOYWinningsStats
} from '@services'
import {
  BadBeatSummaryData,
  InitialBadBeatSummaryData,
  InitialOFPStatsData,
  InitialStatsData,
  NoteColorTags,
  ScreenId
} from '../poker-modal-user-info/poker-modal-user-info.props'

export const DEFAULT_CAREER_STATS_TYPES: CareerStatsType[] = [
  CareerStatsType.TOP_SCORES_TOURNAMENT,
  CareerStatsType.RECENT_SCORES_TOURNAMENT,
  CareerStatsType.TOURNAMENT_CAREER_STATS
]

export interface IPlayerNote  {
  note?: string
  activeColorIndex?: number
}

export interface IGetPlayerNotes {
  [userId: string]: IPlayerNote
}

export const PokerModalUserInfoUtils = {
  getShotsGameType: (isTourney: boolean, isZoom: boolean, isAllInFold: boolean): SHOTS_GAME_STATS_GAME_TYPE =>
    isTourney
      ? SHOTS_GAME_STATS_GAME_TYPE.TOURNAMENT
      : isZoom
        ? SHOTS_GAME_STATS_GAME_TYPE.ZOOM_GAME
        : isAllInFold
          ? SHOTS_GAME_STATS_GAME_TYPE.All_IN_OR_FOLD
          : SHOTS_GAME_STATS_GAME_TYPE.CASH,

  getShotsGameStats: async (
    userIds: Array<number>,
    miniGameTypeIds: Array<number>,
    isTourney: boolean = false,
    isZoom: boolean = false,
    isAllInFold: boolean = false,
    period: number = 7
  ): Promise<ShotsGameStatsInterface> => {
    if (!userIds.length || !miniGameTypeIds.length || !StoreRef.store) {
      return InitialStatsData
    }

    const gameType: SHOTS_GAME_STATS_GAME_TYPE = PokerModalUserInfoUtils.getShotsGameType(isTourney, isZoom, isAllInFold)
    const myCareerStats: ShotsGameStatsUserData = await StoreRef.store.MyCareerStore.getShotsPokerGameStats(
      gameType,
      userIds,
      miniGameTypeIds,
      period
    )
    const pokerStatsKey = getPokerStatsKey(gameType, userIds[0], miniGameTypeIds[0], period)
    const data: ShotsGameStatsInterface = myCareerStats?.[pokerStatsKey] || ({} as ShotsGameStatsInterface)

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

  getShotsOFPGameStats: async (
    userIds: Array<number>,
    fantasyGroupIds: Array<number>,
    period: number = 7
  ): Promise<ShotsOFPGameStatsInterface> => {
    if (!userIds.length || !fantasyGroupIds.length || !StoreRef.store) {
      return InitialOFPStatsData
    }

    const myCareerStats: ShotsOFPGameStatsUserData = await StoreRef.store.MyCareerStore.getShotsOFPGameStats(
      userIds,
      fantasyGroupIds,
      period
    )
    const ofpStatsKey = getOFPStatsKey(userIds[0], fantasyGroupIds[0], period)
    const data: ShotsOFPGameStatsInterface = myCareerStats?.[ofpStatsKey] || ({} as ShotsOFPGameStatsInterface)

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

  getCareerStats: async (
    userIds: Array<number>,
    filter: string = CareerStatsFilterType.ALL_TIME,
    careerStatsTypes: CareerStatsType[] = DEFAULT_CAREER_STATS_TYPES,
    npsYear?: string, // Only used for NPS
    forceRefresh?: boolean
  ): Promise<CareerStatsInterface> => {
    if (!userIds.length || !StoreRef.store) {
      return {
        [0]: DefaultCareerData
      }
    }

    return (await StoreRef.store.MyCareerStore.getCareerStats(userIds, filter, careerStatsTypes, npsYear, forceRefresh)) as CareerStatsInterface
  },

  getPOYWinningsStats: async (userIds: Array<number>): Promise<IPOYWinningsStats> => {
    if (!userIds?.length || !StoreRef.store) {
      return {
        [0]: DefaultPOYWinningsStats
      } as IPOYWinningsStats
    }
    return (await StoreRef.store.MyCareerStore.getPOYWinningsStats(userIds)) as IPOYWinningsStats
  },

  getSkillScoreLeaderboardData: async (): Promise<ISkillScoreLeaderboardData> => (
    await StoreRef.store?.MyCareerStore.getSkillScoreLeaderboardData()
  ) as ISkillScoreLeaderboardData,

  getBadBeatSummary: async (userIds: Array<number>, gameHandsForRunScore = 10): Promise<BadBeatSummaryData> => {
    if (!userIds.length || !StoreRef.store) {
      return InitialBadBeatSummaryData
    }

    const badBeatSummaryData = await StoreRef.store.BadBeatCounterStore.getBadBeatSummaryData(userIds, gameHandsForRunScore)

    const data = badBeatSummaryData?.[userIds[0]] || {}

    return {
      showdownHands: data ? data.showdownHands || 0 : 0,
      badBeatsReceived: data ? data.badBeatsReceived || 0 : 0,
      badBeatsGiven: data ? data.badBeatsGiven || 0 : 0,
      runMeterValue: data ? data.runMeterValue || 0 : 1,
      showAnimation: true
    } as BadBeatSummaryData
  },

  getPlayerNotes: async (userIds: number[]): Promise<IGetPlayerNotes> => {
    const result: IGetPlayerNotes = {}
    if (!StoreRef.store) {
      return result
    }
    const response = await StoreRef.store.PokerTables.getPlayerNotes(userIds)
    Object.keys(response)?.forEach((userId: string) => {
      const { note = '', color = NoteColorTags[0] } = response[userId] || {}
      result[userId] = {
        note,
        activeColorIndex: color ? NoteColorTags.findIndex((cl) => color.toUpperCase() === cl.toUpperCase()) : 0
      } as IPlayerNote
    })
    return result
  },

  savePlayerNotes: async (
    oldNote: string | undefined,
    oldColorIndex: number | undefined,
    note: string | null,
    color: string | null,
    userId: number | undefined
  ): Promise<boolean> => {
    if (!StoreRef.store) {
      return false
    }
    const userNote = note === null ? oldNote : note
    const selectedColor = oldColorIndex ? NoteColorTags[oldColorIndex] : ''
    const noteColor = color === null ? selectedColor : color
    const response = await StoreRef.store.PokerTables.updatePlayerNotes(userId, userNote, noteColor)
    if (response?.success) {
      return true
    }
    StoreRef.store.ToasterStore.showSnackbar(
      {
        id: ScreenId,
        status: SNACKBAR_STATUS.ERROR,
        error: 'pokerTable.playerNotesUpdateFail'
      },
      { priority: ToasterPriority.HIGH }
    )
    return false
  }
}
