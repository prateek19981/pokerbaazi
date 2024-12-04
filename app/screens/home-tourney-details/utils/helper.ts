import { IBlindStructure, TOURNEY_LIST_STATUS } from '@constants'
import { convertNumberToCommasKLC, DATE_FORMAT, getDateDiffInMilliseconds, getMillis, getSplitDateTime, getSplitDateTimeWithSeconds } from '@utils'

export const UNLIMITED_REBUY_TEXT = 'Allowed'

export const getInFormat = (value: number): [string | number] => [String(value).length === 1 ? `0${value}` : value]

export const singularCheck = (check: boolean): string => (check ? 's' : '')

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

export const getCurrentLevel = (status: number, currentLevel: string, stakeDetails: IBlindStructure[]): TGetCurrentLevel => {
  const currentLevelLabel = [TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status)
    ? 'Starting Level'
    : 'Level'
  let currentLevelSmallBlind: number | string = ''
  let currentLevelBigBlind: number | string = ''
  let currentLevelNumber: number = -1
  if ([TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status)) {
    if (stakeDetails?.length && stakeDetails[0]) {
      currentLevelSmallBlind = convertNumberToCommasKLC(Number(stakeDetails[0].smallBlind), true, false, true)
      currentLevelBigBlind = convertNumberToCommasKLC(Number(stakeDetails[0].bigBlind), true, false, true)
    }
  } else if (currentLevel) {
    currentLevelSmallBlind = convertNumberToCommasKLC(Number(currentLevel.split('/')[0]), true, false, true)
    currentLevelBigBlind = convertNumberToCommasKLC(Number(currentLevel.split('/')[1]), true, false, true)
    const currentLevelDetailsIndex = stakeDetails?.findIndex((levelDetails) => levelDetails.bigBlind === Number(currentLevel.split('/')[1]))
    if (currentLevelDetailsIndex >= 0) {
      currentLevelNumber = Number(stakeDetails[currentLevelDetailsIndex].level)
    }
  }

  return { currentLevelLabel, currentLevelSmallBlind, currentLevelBigBlind, currentLevelNumber }
}

export type TGetRemainingTime = {
  remainsDays: number
  remainsHours: number
  remainsMinutes: number
  remainsSeconds: number
}

export const getRemainingTime = (status: number, lateRegEndTime: number, tourneyStartTime: string | number, tourneyEndTime: string | number, regStartTime: string | number, isNGE: boolean | undefined): TGetRemainingTime => {
  if (status === TOURNEY_LIST_STATUS.LATE_REG && lateRegEndTime > 0) {
    const [remainsDays, remainsHours, remainsMinutes, remainsSeconds] = getSplitDateTimeWithSeconds(lateRegEndTime * 1000)
    return { remainsDays, remainsHours, remainsMinutes, remainsSeconds }
  }

  const startTime = status === TOURNEY_LIST_STATUS.ANNOUNCED ? regStartTime : tourneyStartTime

  const timeDifference = (status === TOURNEY_LIST_STATUS.FINISHED)
    ? getDateDiffInMilliseconds(isNGE ? Number(tourneyEndTime) : getMillis(tourneyEndTime as string, DATE_FORMAT.MMM_DD_YYYY_HHmm), isNGE ? Number(tourneyStartTime) : getMillis(tourneyStartTime as string, DATE_FORMAT.MMM_DD_YYYY_HHmm))
    : getDateDiffInMilliseconds(Date.now(), isNGE ? Number(startTime) : getMillis(startTime as string, DATE_FORMAT.MMM_DD_YYYY_HHmm))
  const [remainsDays, remainsHours, remainsMinutes] = (tourneyStartTime || tourneyEndTime ? getSplitDateTime(timeDifference * (timeDifference > 0 ? 1 : -1)) : [])
  return { remainsDays, remainsHours, remainsMinutes, remainsSeconds: -1 }
}

export type TGetBreakDetails = {
  breakHeading: string
  breakValue: string
}

export const getBreakDetails = (breakIn: number, status: number): TGetBreakDetails => {
  if ([TOURNEY_LIST_STATUS.REGISTERING, TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.FINISHED, TOURNEY_LIST_STATUS.CANCELLED].includes(status)) {
    return {
      breakHeading: 'Break',
      breakValue: 'Every 25 mins past the hour'
    }
  } else {
    return {
      breakHeading: 'Break In',
      breakValue: `${breakIn || '- '} min`
    }
  }
}
