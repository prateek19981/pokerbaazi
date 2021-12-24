import ApiService from './network/api-service'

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
  return queryString.slice(0, -1)
}

/**
 * Translates text.
 * @param key The i18n key.
 */
export const translate = (key: string) => {
  // TODO: Read messages from JSON /Translate message using language file
  return key
}
