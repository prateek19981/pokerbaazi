import { DATE_FORMAT, formatDate, subtractFromDate, TIME_HANDS } from '@baazi-games/js-common-utils'

// winner section data.
export const today = formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD)
export const yesterday = subtractFromDate(null, 1, TIME_HANDS.DAYS, DATE_FORMAT.YYYY_MM_DD)
export const yesterdayNpsFormatted = subtractFromDate(null, 1, TIME_HANDS.DAYS, DATE_FORMAT.Do_MMM_YYYY_2)
export const dayBeforeYesterday: string = subtractFromDate(null, 2, TIME_HANDS.DAYS, DATE_FORMAT.YYYY_MM_DD)
export const dayBeforeYesterdayFormatted: string = subtractFromDate(null, 2, TIME_HANDS.DAYS, DATE_FORMAT.DD_Mmm_YYYY)
export const twoDaysBeforeYesterday: string = subtractFromDate(null, 3, TIME_HANDS.DAYS, DATE_FORMAT.YYYY_MM_DD)

export enum NPSPhase {
  PRE = 'pre',
  DURING = 'during',
  POST = 'post'
}
export const getActivePhase = (config: ObjectTypeString): NPSPhase.PRE | NPSPhase.DURING | NPSPhase.POST => {
  const { duringNpcStartDate, duringNpcEndDate } = config
  const duringStartDate = new Date(duringNpcStartDate)
  const duringEndDate = new Date(duringNpcEndDate)
  const curTime = Date.now()
  const startTimer = duringStartDate.getTime() - curTime
  const endTimer = duringEndDate.getTime() - curTime
  let phase = NPSPhase.PRE
  if (startTimer <= 0 && endTimer >= 0) {
    phase = NPSPhase.DURING
  } else if (endTimer <= 0) {
    phase = NPSPhase.POST
  }
  return phase
}
