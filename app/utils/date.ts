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
  'MMM_DD_YYYY_HHmm': 'MMM DD, YYYY HH:mm',
  'YYYY_MM_DD_HH_mm_ss': 'YYYY-MM-DD HH:mm:ss',
  'DD_MM_YYYY': 'DD/MM/YYYY',
  'Do_MMMM_HH_mm': 'Do MMMM, HH:mm',
  'dddd_MMMM_Do_YYYY': 'dddd MMMM Do YYYY',
  'DD_MMM_YYYY': 'DD MMM, YYYY',
  'HH_mm_ss': 'HH:mm:ss',
  'h_mm_A': 'h:mm A',
  'hh_mm_A_DD_MMM_YY': 'hh:mm A, DD MMM\'YY',
  'DD_MMMM_YYYY_h_mm_A': 'DD MMMM YYYY, h:mm A'
}

const getInFormat = (value, format) => {
  const v = Math.floor(value / formats[format])

  return [v, value - v * formats[format]]
}

export const getDateDiffInMiliseconds = (firstDate, secondDate) => new Date(secondDate).valueOf() - new Date(firstDate).valueOf()

export const getTimeInHMS = (time, format) => moment(time, format).format('HH:mm:ss')

export const getMillis = (date: string, format: string) => moment(date, format).valueOf()

export const getFormattedDate = (timeInMillis, dateFormat = DATE_FORMAT.DD_MM_YYYY) => moment(timeInMillis).format(dateFormat)

export const checkUpcomingTourney = (item) => {
  const tourneyTime = new Date(item.startTime).getTime()
  return tourneyTime > Date.now()
}

export const getSplitDateTime = (timeInMilis) => {
  const [days, restMs] = getInFormat(timeInMilis, 'day')
  const [hours, resMs2] = getInFormat(restMs, 'hour')
  const [minutes] = getInFormat(resMs2, 'min')
  return [days, hours, minutes]
}

export const getDurationFromNow = (date) => {
  const dateValue = moment(date, 'YYYYMMDD hh:mm:ss')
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
  return moment.utc(timeInSeconds * 1000).format('HH:mm:ss')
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
