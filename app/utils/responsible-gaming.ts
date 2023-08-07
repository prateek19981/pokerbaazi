import { config } from "@config"
import { Linking } from "react-native"

export const openResponsibleGamingTermsAndConditions = (queryParams) => {
  let responsibleGamingUrl = config.RESPONSIBLE_GAMING_URL
  if (queryParams) {
    responsibleGamingUrl += "?"
    for (const key in queryParams) {
      responsibleGamingUrl += `${key}=${queryParams[key]}&`
    }
    responsibleGamingUrl = responsibleGamingUrl.substr(0, responsibleGamingUrl.length - 1)
  }
  Linking.canOpenURL(responsibleGamingUrl).then((supported) => {
    if (supported) {
      Linking.openURL(responsibleGamingUrl)
    }
  })
}
