import { getImage } from '@assets'
import {
  EBuyinBreakupTypes,
  IBlindStructureData,
  IBuyinBreakupData,
  IDynamicLobbyBlindLevel, IDynamicLobbyMetaData
} from '@baazi-games/connector-services'
import { getTourneyLateRegBlindsTimeFormatted } from '@baazi-games/js-common-utils/src/date.ts'
import { CustomImageSource } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { colors } from '@theme'
import { convertNumberToCommasKLC, getDateDiffInMilliseconds, getSplitDateTime, getSplitDateTimeWithSeconds } from '@utils'

export const getTimeHeading = (status: number): string => {
  if (status === TOURNEY_LIST_STATUS.ANNOUNCED) {
    return 'Reg. opens in'
  } else if (status === TOURNEY_LIST_STATUS.REGISTERING) {
    return 'Starting in'
  } else if ([TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.SEATING, 4, 7].includes(status)) {
    return 'Running since'
  } else if (status === TOURNEY_LIST_STATUS.FINISHED) {
    return 'Run time'
  } else if (status === TOURNEY_LIST_STATUS.CANCELLED) {
    return 'Cancelled'
  } else if (status === TOURNEY_LIST_STATUS.LATE_REG) {
    return 'Late Reg Ends In'
  } else if (status === TOURNEY_LIST_STATUS.PAUSED) {
    return 'Resuming in'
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
  stakeDetails: IBlindStructureData[],
  isNextLevel: boolean
): TGetCurrentLevel => {
  const currentLevelLabel = [TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status) ? 'Starting Level' : isNextLevel ? 'Next Level' : 'Level'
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
    if (!isNextLevel) {
      currentLevelNumber = currentLevel.tournamentLevel
    }
  }

  return { currentLevelLabel, currentLevelSmallBlind, currentLevelBigBlind, currentLevelNumber }
}

export type TGetRebuyLevel = {
  sb: number | string
  bb: number | string
}

export const getRebuyLevel = (rebuyEndLevel: number, stakeDetails: IBlindStructureData[]): TGetRebuyLevel => {
  let sb: string = ''
  let bb: string = ''
  if (rebuyEndLevel && stakeDetails?.length) {
    const stake = stakeDetails.find((stake) => stake.level === rebuyEndLevel)
    if (stake) {
      sb = `${convertNumberToCommasKLC(Number(stake.smallBlind), true, false, true)}`
      bb = `${convertNumberToCommasKLC(Number(stake.bigBlind), true, false, true)}`
    }
  }

  return { sb, bb }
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
  regStartTime: string | number,
  resumeTimestamp: number
): TGetRemainingTime => {
  if (status === TOURNEY_LIST_STATUS.LATE_REG && lateRegEndTime > 0) {
    const [remainsDays, remainsHours, remainsMinutes, remainsSeconds] = getSplitDateTimeWithSeconds(lateRegEndTime * 1000)
    return { remainsDays, remainsHours, remainsMinutes, remainsSeconds }
  }
  if (status === TOURNEY_LIST_STATUS.PAUSED) {
    if (resumeTimestamp > Date.now()) {
      const timeDiffForResume = resumeTimestamp - Date.now()
      const [remainsDays, remainsHours, remainsMinutes] = getSplitDateTime(timeDiffForResume)
      return { remainsDays, remainsHours, remainsMinutes, remainsSeconds: -1 }
    }
    return { remainsDays: 0, remainsHours: 0, remainsMinutes: 0, remainsSeconds: -1 }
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
      breakHeading: 'Next Break',
      breakValue: `${Math.ceil(nextBreakInSeconds / 60) || '- '} min`
    }
  }
}

export type TGetBuyinBreakup = {
  transformedBuyInDetails: IBuyinBreakupData[]
  feePercentage: number
}

export const getTransformedBuyinBreakup = (buyInDetails: IBuyinBreakupData[]): TGetBuyinBreakup => {
  const totalBuyIn = buyInDetails?.length
    ? buyInDetails.reduce((prevValue: number, buyInRow: IBuyinBreakupData) => {
      if (buyInRow.type !== EBuyinBreakupTypes.BOUNTY_PERCENTAGE) {
        return prevValue + (buyInRow.value || 0)
      } else {
        return prevValue
      }
    }, 0)
    : 0
  const totalFee = buyInDetails?.length
    ? buyInDetails.reduce((prevValue: number, buyInRow: IBuyinBreakupData) => {
      if ([EBuyinBreakupTypes.ENTRY_FEE, EBuyinBreakupTypes.BOUNTY_FEE].includes(buyInRow.type)) {
        return prevValue + (buyInRow.value || 0)
      } else {
        return prevValue
      }
    }, 0)
    : 0

  const transformedBuyInDetails: IBuyinBreakupData[] = [
    {
      type: EBuyinBreakupTypes.BUY_IN,
      value:
        (buyInDetails?.find((buyIn) => buyIn.type === EBuyinBreakupTypes.BUY_IN)?.value || 0) +
        (buyInDetails?.find((buyIn) => buyIn.type === EBuyinBreakupTypes.ENTRY_FEE)?.value || 0)
    }
  ]
  if (buyInDetails?.find((buyIn) => buyIn.type === EBuyinBreakupTypes.BOUNTY_AMOUNT)) {
    transformedBuyInDetails.push({
      type: EBuyinBreakupTypes.BOUNTY_AMOUNT,
      value:
        (buyInDetails?.find((buyIn) => buyIn.type === EBuyinBreakupTypes.BOUNTY_AMOUNT)?.value || 0) +
        (buyInDetails?.find((buyIn) => buyIn.type === EBuyinBreakupTypes.BOUNTY_FEE)?.value || 0)
    })
  }

  return {
    transformedBuyInDetails,
    feePercentage: totalBuyIn > 0 ? Math.round((totalFee / totalBuyIn) * 100) : 0
  }
}

export type TGetTimeContainerTagValues = {
  imageSource: CustomImageSource
  color: string
  backgroundColor: string
}

export interface IDetailsBottomRowObject {
  label: string
  value: string
  valueSecondary?: string
  valueSecondaryBB?: boolean
  showInfoIcon?: boolean
  onInfoIconPress?: () => void
}

export const getRunTimeValues = (metaData: IDynamicLobbyMetaData): IDetailsBottomRowObject[] => {
  const rowContents: IDetailsBottomRowObject[] = []
  if (metaData.expectedITMTime || metaData.expectedRunTime || metaData.expectedFTTime) {
    if (metaData.expectedITMTime) {
      rowContents.push({
        value: `${getTourneyLateRegBlindsTimeFormatted(metaData.expectedITMTime * 60)}`,
        label: 'Estimated ITM Time'
      })
    }

    if (metaData.expectedRunTime) {
      rowContents.push({
        value: `${getTourneyLateRegBlindsTimeFormatted(metaData.expectedRunTime * 60)}`,
        label: 'Estimated Run Time'
      })
    }

    if (metaData.expectedFTTime) {
      rowContents.push({
        value: `${getTourneyLateRegBlindsTimeFormatted(metaData.expectedFTTime * 60)}`,
        label: 'Estimated Final Table Time'
      })
    }
  }
  return rowContents
}

export const getTimeContainerTagValues = (tournamentStatus: TOURNEY_LIST_STATUS): TGetTimeContainerTagValues => {
  const result: TGetTimeContainerTagValues = {
    imageSource: getImage('time_container_tag_blue'),
    color: colors.palette.blue100,
    backgroundColor: colors.palette.blueEFF6
  }
  switch (tournamentStatus) {
    case TOURNEY_LIST_STATUS.SEATING:
    case TOURNEY_LIST_STATUS.LATE_REG:
      result.imageSource = getImage('time_container_tag_green')
      result.color = colors.palette.green4E
      result.backgroundColor = colors.palette.greenF1F
      break
    case TOURNEY_LIST_STATUS.STARTED:
      result.imageSource = getImage('time_container_tag_orange')
      result.color = colors.palette.redF27
      result.backgroundColor = colors.palette.orangeFDF6
      break
    case TOURNEY_LIST_STATUS.FINISHED:
    case TOURNEY_LIST_STATUS.CANCELLED:
      result.imageSource = getImage('time_container_tag_red')
      result.color = colors.palette.red49
      result.backgroundColor = colors.palette.redFAF3
      break
    case TOURNEY_LIST_STATUS.PAUSED:
      result.imageSource = getImage('time_container_tag_grey')
      result.color = colors.palette.grey7C
      result.backgroundColor = colors.palette.greenF1F
      break
  }
  return result
}
