import { Linking } from 'react-native'

export const countryCode = '+91'

/**
 * Remove country code from phone number string
 * for +919876543210 return 9876543210
 **/
export const getPhoneNumberWithoutCountryCode = (phoneNumber: string): string => {
  if (!phoneNumber) return null
  return phoneNumber.substring(phoneNumber.length - 10, phoneNumber.length)
}

export const getPhoneNumberWithCountryCode = (phoneNumber: string): string => {
  if (!phoneNumber) return null
  return `${countryCode}${phoneNumber}`
}

export const dialPhoneNumber = (phoneNumber: string) => {
  Linking.openURL(`tel:${phoneNumber}`)
}
