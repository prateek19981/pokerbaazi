import { getImage } from '@assets'
import { colors } from '@theme'
import { IPSLQualifier, PSLTournamentStatus } from '@models'
import { getSplitDateTime, getSplitDateTimeWithSeconds, RootNavigation } from '@utils'
import { PSLHomeTabName } from '@constants'

export const getPSLTimeContainerValues = (status?: PSLTournamentStatus) => {
  switch (status) {
    case 'LATE_REG':
      return {
        imageSource: getImage('time_container_tag_red'),
        color: colors.palette.redD5,
        text: 'Late Reg Ends In'
      }
    default:
      return {
        imageSource: getImage('time_container_tag_blue'),
        color: colors.palette.blue100,
        text: 'Starting in'
      }
  }
}

export enum BUTTON_ACTION {
  LEADERBOARD = 'leaderboard',
  QUALIFIER = 'qualifier',
  PSL_HOME = 'pslHome'
}

/*
Based on three boolean flags - isPSLHome, qualifierOpen, leaderboardAvailable
e.g., 000 -> all False, 111 -> all True, 001 -> Qualifier not open, Leaderboard present [POST Qualifier END]

Primary - Primary Widget Usage i.e., isPSLHome -> 0
Secondary - Internal or PSL home Widget Usgae i.e., isPSLHome -> 1
*/
export enum PSL_WIDGET_BUTTON_STATE {
  PrimaryPreQualifier = '000',
  PrimaryPostQualifier = '001',
  PrimaryQualifiergBegin = '010',
  PrimaryQualifiersRunning = '011',
  SecondaryPreQualifier = '100',
  SecondaryPostQualifier = '101',
  SecondaryQualifiergBegin = '110',
  SecondaryQualifiersRunning = '111'
}
export type PSLWidgetButtonStateType = `${PSL_WIDGET_BUTTON_STATE}`
export type PSLWidgetButtonActionType = `${BUTTON_ACTION}`

// TODO: Add relevant Navigatione
export const onPSLButtonAction = (action: PSLWidgetButtonActionType | BUTTON_ACTION) => {
  switch (action) {
    case BUTTON_ACTION.LEADERBOARD:
      return RootNavigation.navigate('PSLLeaderBoard')
    case BUTTON_ACTION.PSL_HOME:
      return RootNavigation.navigate('PSL', {
        screen: PSLHomeTabName.Overview
      })
    case BUTTON_ACTION.QUALIFIER:
      return RootNavigation.navigate('PSL', {
        screen: PSLHomeTabName.Qualifiers
      })
  }
}

export enum PSL_QUALIFIER_STATUS {
  ANNOUNCED = 'ANNOUNCED',
  LIVE = 'LIVE',
  PLAYING = 'PLAYING',
  PLAYED = 'PLAYED',
  FINISHED = 'FINISHED',
  REGISTERED = 'REGISTERED'
}

export const getPSLMappedStatus = (qualifier?: IPSLQualifier, forWidgetStatus = false) => {
  if (!qualifier) return PSL_QUALIFIER_STATUS.ANNOUNCED

  if (qualifier.status === 'FINISHED' || qualifier.status === 'CANCELLED') {
    if (qualifier.userTournamentStatus === 'PLAYED') return PSL_QUALIFIER_STATUS.PLAYED
    return PSL_QUALIFIER_STATUS.FINISHED
  }
  if (qualifier.status === 'ANNOUNCED' || qualifier.status === 'REGISTERING') {
    if (!forWidgetStatus && qualifier.userTournamentStatus === 'REGISTERED') return PSL_QUALIFIER_STATUS.REGISTERED
    return PSL_QUALIFIER_STATUS.ANNOUNCED
  }
  if (qualifier.status === 'LATE_REG' || qualifier.status === 'STARTED') {
    if (!forWidgetStatus && qualifier.userTournamentStatus === 'REGISTERED') return PSL_QUALIFIER_STATUS.PLAYING
    return PSL_QUALIFIER_STATUS.LIVE
  }

  return PSL_QUALIFIER_STATUS.ANNOUNCED
}

interface IRemainingTime {
  remainsDays: number
  remainsHours: number
  remainsMinutes: number
  remainsSeconds: number
}

export const getRemainingTime = (status: PSLTournamentStatus, endTime: number): IRemainingTime => {
  if (status === 'LATE_REG' && endTime > 0) {
    const [remainsDays, remainsHours, remainsMinutes, remainsSeconds] = getSplitDateTimeWithSeconds(endTime * 1000)
    return { remainsDays, remainsHours, remainsMinutes, remainsSeconds }
  }

  const [remainsDays, remainsHours, remainsMinutes] = getSplitDateTime(endTime * 1000)
  return { remainsDays, remainsHours, remainsMinutes, remainsSeconds: -1 }
}
