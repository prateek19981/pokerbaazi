import { config } from '@config'
import { Linking } from 'react-native'

export const openResponsibleGamingTermsAndConditions = (queryParams: { slideNum?: number; rgtabs?: string }, navigation = null): void => {
  let responsibleGamingUrl = config.RESPONSIBLE_GAMING_URL
  if (queryParams) {
    responsibleGamingUrl += '?'
    for (const key in queryParams) {
      responsibleGamingUrl += `${key}=${queryParams[key]}&`
    }
    responsibleGamingUrl = responsibleGamingUrl.substr(0, responsibleGamingUrl.length - 1)
  }
  if (navigation) {
    navigation.navigate('BrowserView', {
      uri: responsibleGamingUrl,
      title: 'Terms & Conditions',
      showHeader: true
    })
  } else {
    Linking.canOpenURL(responsibleGamingUrl).then((supported) => {
      if (supported) {
        Linking.openURL(responsibleGamingUrl)
      }
    })
  }
}
