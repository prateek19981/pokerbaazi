import { GAME_TILES, PLO_STAKE_GROUPS, STAKE_TYPES, TEXAS_STAKE_GROUPS } from '@constants'
import { colors } from '@theme'
import {
  checkDateInBetween,
  checkIsAfter,
  DATE_FORMAT,
  getCountDownTime,
  getDateDifference,
  getDateFromTime,
  getDateInUTC,
  getFormattedDate,
  TIME_HANDS,
  formatDate,
  addWithDate,
} from '@utils'

enum BUTTON_TEXT {
  ACTIVE = 'Active Now',
  FINISHED = 'Finished',
  STARTING_SOON = 'Starting soon',
}

export const getDateFromTimer = (time) => {
  if (!time) return ''
  const timeValue = time.substring(0, time.length - 1)
  const unit = time?.substring(time.length - 1, time.length)
  return addWithDate(new Date(), parseInt(timeValue), unit, DATE_FORMAT.YYYY_MM_DD)
}

const transformDateTime = (inputDateTime, inputFormat, outputFormat) => {
  const dateTime = inputFormat ? getDateFromTime(inputDateTime, inputFormat) : getDateFromTime(new Date(inputDateTime))
  const roundUp = dateTime.minute() > 30 ? dateTime.add(1, 'hour').startOf('hour') : dateTime.startOf('minute')
  return roundUp.format(outputFormat)
}

export const getLeaderboardDetails = (item) => {
  const currentTime = getDateFromTime(null, DATE_FORMAT.HH_mm_ss)
  const currentDate = getDateInUTC(new Date(), true)
  const startDate = getDateInUTC(new Date(`${item?.startDate} ${item?.startTime}`), true)
  const isAfterStartTime = checkIsAfter(currentDate, startDate)
  const endDate = getDateInUTC(new Date(`${item?.endDate} ${item?.endTime}`), true)
  const isAfterEndTime = checkIsAfter(currentDate, endDate)

  // Calculating active interval or next interval to be started on the basis of current time
  // for handling multiple interval scenario
  const intervalInfo =
    item?.intervals?.map((i) => {
      const _startTime = getDateFromTime(i.startTime, DATE_FORMAT.HH_mm_ss)
      const _endTime = getDateFromTime(i.endTime, DATE_FORMAT.HH_mm_ss)
      const inBetweenInterval = checkDateInBetween(_startTime, _endTime, currentTime)
      const diff = getDateDifference(_startTime, currentTime, TIME_HANDS.SECONDS)
      const isActive = !isAfterEndTime && isAfterStartTime && (diff === 0 || inBetweenInterval)
      return { diff, isActive, startTime: i.startTime }
    }) || []
  const isIntervalActive = intervalInfo.filter((i) => i.isActive).length > 0
  const startTimeForNextInterval = intervalInfo
    .filter((i) => i.diff > 0)
    .reduce((prev, curr) => (prev?.diff < curr?.diff ? prev : curr), null)

  const _startTime = transformDateTime(item?.startTime, DATE_FORMAT.HH_mm_ss, DATE_FORMAT.h_mm_A)
  const _endTime = transformDateTime(item?.endTime, DATE_FORMAT.HH_mm_ss, DATE_FORMAT.h_mm_A)
  const eventStartDate = transformDateTime(startDate, DATE_FORMAT.HH_mm_ss, DATE_FORMAT.Do_MMM)
  if (item?.isActive || isIntervalActive) {
    const endDate = Date.now() + (item?.startTime > item?.endTime ? 86400000 : 0)
    const countDownTime = getCountDownTime(`${getFormattedDate(endDate, DATE_FORMAT.YYYY_MM_DD)} ${item.endTime}`)
    return {
      text: BUTTON_TEXT.ACTIVE,
      isIntervalActive,
      isAfterStartTime,
      countDownTime,
      interval: _startTime + '-' + _endTime,
      eventStartDate,
    }
  } else if (isAfterEndTime) {
    return {
      buttonStyle: { backgroundColor: colors.palette.redE1B },
      text: BUTTON_TEXT.FINISHED,
      finished: true,
      isAfterStartTime,
      interval: _startTime + '-' + _endTime,
      eventStartDate,
    }
  } else {
    let time
    let alreadyStarted = false
    if (new Date(item?.startDate) < new Date()) {
      const leaderboardStartTime = startTimeForNextInterval?.startTime || (item.intervals?.[0]?.startTime ?? item.startTime)
      const startTime = getDateFromTime(leaderboardStartTime, DATE_FORMAT.HH_mm_ss)
      const _time = startTime.diff(currentTime, 'hours')
      if (_time === 0) {
        const timeInMin = startTime.diff(currentTime, 'minutes')
        time = timeInMin <= 0 ? BUTTON_TEXT.STARTING_SOON : `${timeInMin}m`
        alreadyStarted = timeInMin <= 0
      } else if (_time < 0) {
        time = `${24 + _time}h`
      } else {
        time = `${_time}h`
      }
    } else {
      const _time = startDate.diff(currentDate, 'days')
      if (_time > 0) {
        time = `${_time}d`
      } else {
        const timeInHrs = startDate.diff(currentDate, 'hours')
        const timeInMin = startDate.diff(currentDate, 'minutes')
        if (timeInHrs > 0) {
          time = `${timeInHrs}h`
        } else {
          time = timeInMin <= 0 ? BUTTON_TEXT.STARTING_SOON : `${timeInMin}m`
          alreadyStarted = timeInMin <= 0
        }
      }
    }
    let leaderboardDate: string
    const startTime = parseInt(item?.startTime?.slice(0, 2))
    const timeLeftUnit = time?.slice(time.length - 1)
    // setting date manually for future leaderboard in case of leaderboard startTime is 12AM-2AM
    if (timeLeftUnit === 'h' && startTime >= 0 && startTime < 2) {
      const result = new Date()
      result.setDate(result.getDate() + 1)
      leaderboardDate = formatDate(result, DATE_FORMAT.YYYY_MM_DD)
    } else {
      leaderboardDate = getDateFromTimer(time || '')
    }

    return {
      buttonStyle: { backgroundColor: colors.palette.blueC9, borderWidth: 1, borderColor: colors.palette.whiteEA },
      textStyle: { color: colors.palette.whiteEA },
      text: alreadyStarted ? time : `Starts in ${time}`,
      arrowStyle: { borderColor: colors.palette.whiteEA },
      isAfterStartTime,
      interval: _startTime + '-' + _endTime,
      leaderboardDate,
      eventStartDate,
    }
  }
}

export const getTitle = (leaderboardData): string => {
  const { gameType, stakesGroup } = leaderboardData
  const stakeText = stakesGroup[0].toUpperCase() + stakesGroup?.slice(1)
  if (gameType === 'plo') {
    return `PLO (${stakeText})`
  } else {
    return `HOLD'EM (${stakeText})`
  }
}

export const leaderboardStakeFilters = (gameType: GAME_TILES, showNanoStake : boolean) => {
  return Object.keys(STAKE_TYPES).map((stake) => {
    return {
      id: STAKE_TYPES[stake],
      title: stake,
      subTitle:
        gameType === GAME_TILES.TEXAS ? TEXAS_STAKE_GROUPS[STAKE_TYPES[stake]].join(', ') : PLO_STAKE_GROUPS[STAKE_TYPES[stake]].join(', '),
    }
  }).filter((e) => (e.id === STAKE_TYPES.NANO ? showNanoStake : true))
}

export const formatRank = (rank: number): string => {
  return rank < 10 ? `0${rank}` : String(rank)
}
