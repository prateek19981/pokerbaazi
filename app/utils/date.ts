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
  MMM_DD_YYYY_HHmm: 'MMM DD, YYYY HH:mm',
  // 2022-01-24 08:47:24
  YYYY_MM_DD_HH_mm_ss: 'YYYY-MM-DD HH:mm:ss',
  // 2022-01-24 08:47:24.789
  YYYY_MM_DD_HH_mm_ss_SSS: 'YYYY-MM-DD HH:mm:ss.SSS',
  // 24/01/2022
  DD_MM_YYYY: 'DD/MM/YYYY',
  // 24-01-2022
  DD_MM_YYYY_DASH: 'DD-MM-YYYY',
  // 24th January, 08:47
  Do_MMMM_HH_mm: 'Do MMMM, HH:mm',
  // Monday January 24th 2022
  dddd_MMMM_Do_YYYY: 'dddd MMMM Do YYYY',
  // 24 Jan, 2022
  DD_MMM_YYYY: 'DD MMM, YYYY',
  // 2022-01-24
  YYYY_MM_DD: 'YYYY-MM-DD',
  // 08:47:24
  HH_mm_ss: 'HH:mm:ss',
  // 8:47 AM
  h_mm_A: 'h:mm A',
  // 08:47 AM, 24 Jan'22
  hh_mm_A_DD_MMM_YY: "hh:mm A, DD MMM'YY",
  // 08:47 AM, 24 Jan'22
  hA: 'ha',
  // 24 January 2022, 8:47 AM
  DD_MMMM_YYYY_h_mm_A: 'DD MMMM YYYY, h:mm A',
  // 24th Jan, 2022 08:47:24
  Do_MMM_YYYY_HH_mm_ss: 'Do MMM, YYYY HH:mm:ss',
  // Jan 24, 2022 08:47AM
  MMM_D_YYYY_HH_MM_AMPM: 'MMM D, yyyy hh:mmA',
  // 24th January
  Do_MMMM: 'Do MMMM',

  Do_MMM: 'Do MMM',

  // 20220124 08:47:24
  YYYYMMDD_hh_mm_ss: 'YYYYMMDD hh:mm:ss',
  // 20220124 08:47:24
  MMM_YYYY: 'MMM YYYY',

  DD_MM_YYYY_hh_mm_A: 'DD-MM-YYYY hh:mm A',

  MMM_D_YYYY_h_mm_A: 'MMM D, YYYY | h:mm A',

  MMM_D_YYYY: 'MMM D, YYYY',

  MMM_D_yyyy_hh_mm_A: 'MMM D, yyyy hh:mm A',

  lll: 'lll',

  Do_MMM_YYYY_HH_mm_A: 'Do MMM YYYY, HH:mm A',

  E_LLL_dd_yyyy_HH_mm_ss_z: 'E LLL dd yyyy HH:mm:ss z',

  L_L: 'll',

  MM_DD_YYYY: 'MMM DD YYYY',

  MMM_yyyy: 'MMM, yyyy',

  Do_MMM_yyyy: 'Do MMM, yyyy',

  MMM_DD_YYYY: 'MMM DD, YYYY',

  MMMM_D_yyyy_hh_mm_A: 'MMMM D, yyyy hh:mmA',

  DD_MM_yyyy: 'DD/MM/yyyy',

  MM_yyyy: 'MM/yyyy',

  MMMM_yyyy: 'MMMM, yyyy',

  HH: 'HH',
  YYYY: 'yyyy',
  SS: 'ss',
  MM: 'mm',

  DD_MM_yyyy_hh_mm_A_TO_hh_mm_A: 'DD-MM-yyyy (hh:mm A to hh:mm A)',

  DD_MM_yyyy_DASH: 'DD-MM-yyyy',

  hh_mm_A_PIPE_DD_MM_YYYY_DASH: 'hh:mm A | DD-MM-YYYY',

  DD_MMMM_YYYY: 'DD MMMM YYYY',

  hh_mm_A: 'hh:mm A',

  MMM_D_yyyy: 'MMM D, yyyy',

  // '2022-03-04T15:03:35.3535+05:30'
  YYYY_MM_DD_T_HH_mm_ss_sssZ: 'YYYY-MM-DDTHH:mm:ss.sssZ',

  Do_MMM_YYYY: 'Do MMM, YYYY',

  MMM_YY: 'MMM YY',

  DD_MM_YYYY_HH_mm_ss: 'DD/MM/YYYY HH:mm:ss'
}

export enum TIME_HANDS {
  HOURS = 'hours',
  MINUTES = 'minutes',
  SECONDS = 'seconds',
  DAYS = 'days',
}

export enum DATE_OPERATION_METHODS {
  ADD = 'add',
  SUBTRACT = 'subtract'
}

export const getDateInUTC = (inputDate = null, utc = null, inputDateFormat = null) => {
  let outputDate = inputDate ? moment(inputDate) : moment()
  if (inputDateFormat) {
    outputDate = moment(outputDate, inputDateFormat)
  }
  if (utc) {
    return outputDate.utc(true)
  }
  return outputDate
}

const getInFormat = (value, format) => {
  const v = Math.floor(value / formats[format])

  return [v, value - v * formats[format]]
}

export const getDateDiffInMilliseconds = (firstDate, secondDate) =>
  new Date(secondDate).valueOf() - new Date(firstDate).valueOf()

export const getTimeInHMS = (time, format) => moment(time, format).format(DATE_FORMAT.HH_mm_ss)

export const getMillis = (date: string, format: string = DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) => moment(date, format).valueOf()

export const getFormattedDate = (timeInMillis: any = moment(), dateFormat = DATE_FORMAT.DD_MM_YYYY) => moment(timeInMillis).format(dateFormat)

export const getFormattedCurrentDateTime = (dateFormat = DATE_FORMAT.YYYY_MM_DD_HH_mm_ss_SSS) => moment().format(dateFormat)

export const getFormattedDateInUTC = (timeInMillis: any = moment(), dateFormat = DATE_FORMAT.DD_MM_YYYY, utc = true) => moment(timeInMillis).utc(utc).format(dateFormat)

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

export const formatDate = (inputDate, outputFormat: string = DATE_FORMAT.Do_MMM_YYYY_HH_mm_A, inputFormat = null) => {
  if (inputDate) {
    return inputFormat ? moment(inputDate, inputFormat).format(outputFormat) : moment(inputDate).format(outputFormat)
  }
  return moment().format(outputFormat)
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
    return (
      `${transformDateTime(startDateTime, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.DD_MM_YYYY_DASH)}` +
      ` (${transformDateTime(startDateTime, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.hA)}` +
      ` to ${transformDateTime(endDateTime, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.hA)})`
    )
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

export const subtractFromDate = (inputDate: any, quantity, unit = TIME_HANDS.DAYS, format = null, toISO = false) => {
  const date: any = inputDate ? moment(inputDate).subtract(quantity, unit) : moment().subtract(quantity, unit)
  if (toISO) {
    date.toISOString()
  }
  if (format) {
    return date.format(format)
  }
  return date
}

export const addWithDate = (inputDate: any, quantity, unit = TIME_HANDS.DAYS, format = null, toISO = false) => {
  const date: any = inputDate ? moment(inputDate).add(quantity, unit) : moment().add(quantity, unit)
  if (toISO) {
    date.toISOString()
  }
  if (format) {
    date.format(format)
  }
  return date
}

export const getDateDifference = (date1, date2 = null, differenceUnit = TIME_HANDS.DAYS) => date2 ? date1.diff(date2, differenceUnit) : date1.diff(moment(), differenceUnit)

export const checkIsAfter = (startDate, endDate) : boolean => !!moment(startDate).isAfter(endDate)

export const checkDateInBetween = (startDate, endDate, dateToCheck): boolean => !!moment(dateToCheck).isBetween(moment(startDate), moment(endDate))

export const getDuration = (quantity: number, unit: TIME_HANDS = TIME_HANDS.MINUTES, conversionUnit: TIME_HANDS = TIME_HANDS.MINUTES) => {
  let outputDate: any = ''
  switch (conversionUnit) {
    case TIME_HANDS.DAYS: outputDate = moment.duration(quantity, unit).asDays()
      break
    case TIME_HANDS.HOURS: outputDate = moment.duration(quantity, unit).asHours()
      break
    case TIME_HANDS.MINUTES: outputDate = moment.duration(quantity, unit).asMinutes()
      break
    case TIME_HANDS.SECONDS: outputDate = moment.duration(quantity, unit).asSeconds()
      break
  }
  return outputDate
}

export const getDateFromTime = (inputDate = null, inputDateFormat: string = null) => {
  let outputDate
  if (inputDateFormat && inputDate) {
    outputDate = moment(inputDate, inputDateFormat)
  } else if (inputDateFormat) {
    outputDate = moment(moment(), inputDateFormat)
  } else {
    outputDate = moment()
  }
  return outputDate
}

export const getDateDifferenceWithInputFormat = (date1, date2 = null, differenceUnit = TIME_HANDS.DAYS, inputformat = DATE_FORMAT.DD_MM_YYYY_HH_mm_ss) => {
  const endDate = moment(date1, inputformat)
  const startDate = date2 ? moment(date2, inputformat) : moment(moment(), inputformat)
  return endDate.diff(startDate, differenceUnit)
}

export function secondsToDhms(seconds: number) {
  seconds = Number(seconds)
  const d = Math.floor(seconds / (3600 * 24))
  const h = Math.floor(seconds % (3600 * 24) / 3600)
  const m = Math.floor(seconds % 3600 / 60)
  const s = Math.floor(seconds % 60)

  const dDisplay = d > 0 ? d + "d: " : ""
  const hDisplay = h > 0 ? h + "h: " : ""
  const mDisplay = m > 0 ? m + "m: " : ""
  const sDisplay = s > 0 ? s + "s" : ""
  return dDisplay + hDisplay + mDisplay + sDisplay
}
