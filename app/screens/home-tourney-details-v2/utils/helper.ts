import { IBlindStructureData, IDynamicLobbyBlindLevel, IParentSattyTourneyData } from '@baazi-games/connector-services'
import { GAME_ID, GAME_TYPE, LOBBY_ID, TOURNEY_LIST_STATUS } from '@constants'
import { convertNumberToCommasKLC, getDateDiffInMilliseconds, getSplitDateTime, getSplitDateTimeWithSeconds } from '@utils'

export const UNLIMITED_REBUY_TEXT = 'Allowed'

export const getInFormat = (value: number): [string | number] => [String(value).length === 1 ? `0${value}` : value]

export const getTimeHeading = (status: number): string => {
  if (status === TOURNEY_LIST_STATUS.ANNOUNCED) {
    return 'Registrations opening in'
  } else if (status === TOURNEY_LIST_STATUS.REGISTERING) {
    return 'Starting in'
  } else if ([TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.SEATING, 4, 7].includes(status)) {
    return 'Running since'
  } else if (status === TOURNEY_LIST_STATUS.FINISHED) {
    return 'Run time'
  } else if (status === TOURNEY_LIST_STATUS.CANCELLED) {
    return 'Cancelled'
  } else if (status === TOURNEY_LIST_STATUS.LATE_REG) {
    return 'Late registration ending in'
  }
  return ''
}

export type TGetCurrentLevel = {
  currentLevelSmallBlind: number | string
  currentLevelBigBlind: number | string
  currentLevelNumber: number
  currentLevelLabel: string
}

export const getCurrentLevel = (
  status: number,
  currentLevel: IDynamicLobbyBlindLevel,
  stakeDetails: IBlindStructureData[]
): TGetCurrentLevel => {
  const currentLevelLabel = [TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status) ? 'Starting Level' : 'Level'
  let currentLevelSmallBlind: number | string = ''
  let currentLevelBigBlind: number | string = ''
  let currentLevelNumber: number = -1
  if ([TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status)) {
    if (stakeDetails?.length && stakeDetails[0]) {
      currentLevelSmallBlind = convertNumberToCommasKLC(Number(stakeDetails[0].smallBlind), true, false, true)
      currentLevelBigBlind = convertNumberToCommasKLC(Number(stakeDetails[0].bigBlind), true, false, true)
    }
  } else if (currentLevel && currentLevel.smallBlind && currentLevel.bigBlind) {
    currentLevelSmallBlind = convertNumberToCommasKLC(currentLevel.smallBlind, true, false, true)
    currentLevelBigBlind = convertNumberToCommasKLC(currentLevel.bigBlind, true, false, true)
    currentLevelNumber = currentLevel.tournamentLevel
  }

  return { currentLevelLabel, currentLevelSmallBlind, currentLevelBigBlind, currentLevelNumber }
}

export type TGetRemainingTime = {
  remainsDays: number
  remainsHours: number
  remainsMinutes: number
  remainsSeconds: number
}

export const getRemainingTime = (
  status: number,
  lateRegEndTime: number,
  tourneyStartTime: string | number,
  tourneyEndTime: string | number,
  regStartTime: string | number
): TGetRemainingTime => {
  if (status === TOURNEY_LIST_STATUS.LATE_REG && lateRegEndTime > 0) {
    const [remainsDays, remainsHours, remainsMinutes, remainsSeconds] = getSplitDateTimeWithSeconds(lateRegEndTime * 1000)
    return { remainsDays, remainsHours, remainsMinutes, remainsSeconds }
  }

  const startTime = status === TOURNEY_LIST_STATUS.ANNOUNCED ? regStartTime : tourneyStartTime

  const timeDifference =
    status === TOURNEY_LIST_STATUS.FINISHED
      ? getDateDiffInMilliseconds(Number(tourneyEndTime), Number(tourneyStartTime))
      : getDateDiffInMilliseconds(Date.now(), Number(startTime))
  const [remainsDays, remainsHours, remainsMinutes] =
    tourneyStartTime || tourneyEndTime ? getSplitDateTime(timeDifference * (timeDifference > 0 ? 1 : -1)) : []
  return { remainsDays, remainsHours, remainsMinutes, remainsSeconds: -1 }
}

export type TGetBreakDetails = {
  breakHeading: string
  breakValue: string
}

export const getBreakDetails = (nextBreakInSeconds: number, status: number): TGetBreakDetails => {
  if (
    [TOURNEY_LIST_STATUS.REGISTERING, TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.FINISHED, TOURNEY_LIST_STATUS.CANCELLED].includes(
      status
    )
  ) {
    return {
      breakHeading: 'Break',
      breakValue: 'Every 25 mins past the hour'
    }
  } else {
    return {
      breakHeading: 'Break In',
      breakValue: `${Math.ceil(nextBreakInSeconds / 60) || '- '} min`
    }
  }
}

export const convertParentSattyToTourneyType = (parentSattyTourney: IParentSattyTourneyData): TourneyType => ({
  tourneyId: parentSattyTourney.tourneyId,
  tourneyName: parentSattyTourney.tourneyName,
  tourneyShortName: parentSattyTourney.tourneyShortName,
  isNGE: true,
  status: parentSattyTourney.tourneyStatus,
  serverUrl: parentSattyTourney.serverUrl,
  lobbyName: parentSattyTourney.lobbyName,
  startTime: parentSattyTourney.startTime,
  winAmount: parentSattyTourney.prizeAmount,
  gameType: GAME_TYPE.TOURNAMENT,
  playerCount: parentSattyTourney.playerCount,
  buyIn: parentSattyTourney.buyIn,
  // Below are required but unknown
  firstRankPrize: 1,
  prizeTicketsCount: 1,
  isEntryTicket: false,
  isPrizeTicket: true,
  isSatellite: true,
  multiDayType: 0,
  isMultiDay: false,
  parentTournamentId: 0,
  satelliteCount: 0,
  // Below are unknown
  serverId: 0,
  isFinalDay: false,
  listType: '',
  featured: false,
  bountyTournament: false,
  lateRegEndTime: 0,
  blindIncrementInterval: 0,
  gameId: GAME_ID.HOLD_EM,
  completionTime: 0,
  isAddon: false,
  detailsImg: '',
  isRebuy: false,
  lateRegistrationEndTimeStamp: 0,
  lobbyId: LOBBY_ID.TOURNAMENT,
  maxPlayers: 8,
  showNps: false,
  timerTournament: false,
  winTheButtons: false,
  tourneyMaxPlayers: 2000,
  remainingPlayersCount: parentSattyTourney.playerCount,
  tournamentMinPlayers: 2
})
