import moment from 'moment'

const min = 60 * 1000
const hour = 60 * min
const day = 24 * hour

const formats = {
  min,
  hour,
  day,
}

export const DATE_FORMAT = {
  // Jan 24, 2022 08:47
  'MMM_DD_YYYY_HHmm': 'MMM DD, YYYY HH:mm',
  // 2022-01-24 08:47:24
  'YYYY_MM_DD_HH_mm_ss': 'YYYY-MM-DD HH:mm:ss',
  // 24/01/2022
  'DD_MM_YYYY': 'DD/MM/YYYY',
  // 24-01-2022
  'DD_MM_YYYY_DASH': 'DD-MM-YYYY',
  // 24th January, 08:47
  'Do_MMMM_HH_mm': 'Do MMMM, HH:mm',
  // Monday January 24th 2022
  'dddd_MMMM_Do_YYYY': 'dddd MMMM Do YYYY',
  // 24 Jan, 2022
  'DD_MMM_YYYY': 'DD MMM, YYYY',
  // 2022-01-24
  'YYYY_MM_DD': 'YYYY-MM-DD',
  // 08:47:24
  'HH_mm_ss': 'HH:mm:ss',
  // 8:47 AM
  'h_mm_A': 'h:mm A',
  // 08:47 AM, 24 Jan'22
  'hh_mm_A_DD_MMM_YY': 'hh:mm A, DD MMM\'YY',
  // 08:47 AM, 24 Jan'22
  'hA': 'ha',
  // 24 January 2022, 8:47 AM
  'DD_MMMM_YYYY_h_mm_A': 'DD MMMM YYYY, h:mm A',
  // 24th Jan, 2022 08:47:24
  'Do_MMM_YYYY_HH_mm_ss': 'Do MMM, YYYY HH:mm:ss',
  // Jan 24, 2022 08:47AM
  'MMM_D_YYYY_HH_MM_AMPM': 'MMM D, yyyy hh:mmA',
  // 24th January
  'Do_MMMM': 'Do MMMM',
  // 20220124 08:47:24
  'YYYYMMDD_hh_mm_ss': 'YYYYMMDD hh:mm:ss',
  // 20220124 08:47:24
  'MMM_YYYY': 'MMM YYYY',

  'DD_MM_YYYY_hh_mm_A': 'DD-MM-YYYY hh:mm A',

  'MMM_D_YYYY_h_mm_A': 'MMM D, YYYY | h:mm A',

  'MMM_D_YYYY': 'MMM D, YYYY',

  'MMM_D_yyyy_hh_mm_A': 'MMM D, yyyy hh:mm A',

  'lll': 'lll',

  'Do_MMM_YYYY_HH_mm_A': 'Do MMM YYYY, HH:mm A',

  'E_LLL_dd_yyyy_HH_mm_ss_z': 'ddd MMM DD yyyy HH:mm:ss z',

  'L_L': 'll'
}

const getInFormat = (value, format) => {
  const v = Math.floor(value / formats[format])

  return [v, value - v * formats[format]]
}

export const getDateDiffInMilliseconds = (firstDate, secondDate) => new Date(secondDate).valueOf() - new Date(firstDate).valueOf()

export const getTimeInHMS = (time, format) => moment(time, format).format(DATE_FORMAT.HH_mm_ss)

export const getMillis = (date: string, format: string = DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) => moment(date, format).valueOf()

export const getFormattedDate = (timeInMillis, dateFormat = DATE_FORMAT.DD_MM_YYYY) => moment(timeInMillis).format(dateFormat)

export const getFormattedDateInUTC = (timeInMillis, dateFormat = DATE_FORMAT.DD_MM_YYYY) => moment(timeInMillis).utc().format(dateFormat)

export const checkUpcomingTourney = (item) => {
  const tourneyTime = new Date(item.startTime).getTime()
  return tourneyTime > Date.now()
}

export const getSplitDateTime = (timeInMillis) => {
  const [days, restMs] = getInFormat(timeInMillis, 'day')
  const [hours, resMs2] = getInFormat(restMs, 'hour')
  const [minutes] = getInFormat(resMs2, 'min')
  return [days, hours, minutes]
}

export const getDurationFromNow = (date, dateFormat = DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) => {
  const dateValue = moment(date, dateFormat)
  const duration = moment.duration(dateValue.diff(moment.now()))
  const durationInDays = dateValue.diff(moment.now(), 'days') > 0 ? `${dateValue.diff(moment.now(), 'days')}d ` : ''
  const durationInHours = duration.hours() > 0 ? `${duration.hours()}hrs ` : ''
  const durationInMinutes = duration.minutes() > 0 ? `${duration.minutes()}m ` : ''
  const durationInSeconds = duration.seconds() > 0 ? `${duration.seconds()}s ` : ''
  if (!durationInDays && !durationInHours && !durationInMinutes) {
    return `${durationInSeconds}`
  } else if (!durationInDays && !durationInHours) {
    return `${durationInMinutes}`
  } else {
    return `${durationInDays}${durationInHours}`
  }
}

export const transformDateTime = (inputDateTime, inputFormat, outputFormat) => {
  const dateTime = inputFormat ? moment(inputDateTime, inputFormat) : moment(new Date(inputDateTime))
  return dateTime.format(outputFormat)
}

export const formatDate = (inputDate, outputFormat) => {
  return moment(inputDate).format(outputFormat)
}

/**
 * Function to return days difference in today and passed date
 * @param date string
 */
export const cooldownDaysCalculator = (date = '') => {
  const today = moment()
  return today.diff(moment(date), 'days')
}

export const formatSecToHMS = (timeInSeconds: number) => {
  return moment.utc(timeInSeconds * 1000).format(DATE_FORMAT.HH_mm_ss)
}

export const formatHMSToSec = (time) => {
  return moment.duration(time).asSeconds()
}

export const formatStringToHHMMSS = (timeStamp) => {
  const timeString = []
  const splitTimeStamp = timeStamp.split(/[,.:]+/)
  for (const timePart of splitTimeStamp) {
    timeString.push(timePart.toString().padStart(2, '0'))
  }
  if (splitTimeStamp.length === 1) {
    return `${'00:' + '00:' + timeString}`
  } else if (splitTimeStamp.length === 2) {
    return `${'00:' + timeString.join(':')}`
  } else {
    return timeString.join(':')
  }
}

export const formatDateRange = (startDateTime, endDateTime) => {

  endDateTime = endDateTime.replace('23:59:59', '00:00:00')

  const startTime = startDateTime?.split(' ')[1]
  const endTime = endDateTime?.split(' ')[1]

  if (startTime === endTime) {

    return `${transformDateTime(startDateTime, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.DD_MM_YYYY_DASH)}`

  } else {

    return `${transformDateTime(startDateTime, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.DD_MM_YYYY_DASH)}` +
     ` (${transformDateTime(startDateTime, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.hA)}` +
     ` to ${transformDateTime(endDateTime, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.hA)})`

  }
}

export const getCountDownTime = (date, format = DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) => {
  const timeInMillis = getMillis(date, format)
  const millisRemaining = timeInMillis - Date.now()

  if (millisRemaining > 0) {
    const secondsRemaining = Math.floor(millisRemaining / 1000)
    if (secondsRemaining < 60) {
      return `${secondsRemaining}s`
    }
    const minutesRemaining = Math.floor(secondsRemaining / 60)
    if (minutesRemaining < 60) {
      return `${minutesRemaining}m`
    }

    const hoursRemaining = Math.floor(minutesRemaining / 60)
    if (hoursRemaining < 24) {
      return `${hoursRemaining}h`
    }

    const daysRemaining = Math.floor(hoursRemaining / 24)
    return `${daysRemaining}d`

  }
  return ''
}

export const getExpiryStatus = (expiry: string) => {
  return moment() > moment(expiry)
}

export const getMomentDateFormat = (date: string, format: string = DATE_FORMAT.Do_MMM_YYYY_HH_mm_A) => {
  if (date) {
    return moment(date).format(format)
  }
  return moment().format(format)
}

console.log("date", getFormattedDate(Date.now(), DATE_FORMAT.E_LLL_dd_yyyy_HH_mm_ss_z))
