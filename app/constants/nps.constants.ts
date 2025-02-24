import { DATE_FORMAT, formatDate, subtractFromDate, TIME_HANDS } from '@services'

// winner section data.
export const today = formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD)
export const yesterday = subtractFromDate(null, 1, TIME_HANDS.DAYS, DATE_FORMAT.YYYY_MM_DD)
export const yesterdayNpsFormatted = subtractFromDate(null, 1, TIME_HANDS.DAYS, DATE_FORMAT.Do_MMM_YYYY_2)
export const dayBeforeYesterday: string = subtractFromDate(null, 2, TIME_HANDS.DAYS, DATE_FORMAT.YYYY_MM_DD)
export const dayBeforeYesterdayFormatted: string = subtractFromDate(null, 2, TIME_HANDS.DAYS, DATE_FORMAT.DD_Mmm_YYYY)
export const twoDaysBeforeYesterday: string = subtractFromDate(null, 3, TIME_HANDS.DAYS, DATE_FORMAT.YYYY_MM_DD)
