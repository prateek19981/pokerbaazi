import Constants from 'expo-constants'

export const isStandalone = () => Constants.appOwnership === 'standalone'
