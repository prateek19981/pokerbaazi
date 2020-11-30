import ApiService from './network/api-service'
import moment from "moment"
/**
 * Set the authToken
 * @param authToken
 */
export const setAuthToken = (authToken: string) => {
  ApiService.getInstance().updateAuthToken(authToken)
}

export const getQueryString = (params) => {
  let queryString = ''
  params.forEach((input) => {
    const { key = '', value = '' } = input
    queryString += key + '=' + value + '&'
  })
  const newParam = queryString.slice(0, -1)
  return newParam
}

/**
 * Translates text.
 * @param key The i18n key.
 */
export const translate = (key: string) => {
  // TODO: Read messages from JSON /Translate message using language file
  return key
}

/**
 * Function to return days diffrence in today and passed date
 * @param date string
 */
export const cooldownDaysCalculator = (date = '') => {
  const today = moment()
  const dayDifference = today.diff(moment(date), 'days')
  return dayDifference
}

/**
 * Format the number with Local.
 * ex : 2530000 will convert to 2,53,0000
 * @param number
 */
export const formatNumber = (number: number): string => {
  return number.toLocaleString('en-IN')
}
