import ReactNativeBiometrics from 'react-native-biometrics'

export enum BIOMETRICS_RESPONSE {
  FAILED = 'failed',
  CANCELLED = 'cancelled',
  SUCCESS = 'success',
  NOT_AVAILABLE = 'notAvailable',
}

export const checkBiometrics = async () : Promise<BIOMETRICS_RESPONSE> => {
  const { biometryType, available, error } = await ReactNativeBiometrics.isSensorAvailable()
  console.log('biometrics response', { biometryType, available, error })
  if (available) {
    try {
      const resultObject = await ReactNativeBiometrics.simplePrompt({ promptMessage: 'Confirm biometrics' })
      console.log('resultObject', resultObject)
      const { success } = resultObject
      if (success) {
        console.log('successful biometrics provided, going to check session now')
        return BIOMETRICS_RESPONSE.SUCCESS
      } else {
        console.log('user cancelled biometric prompt, resetting session')
        return BIOMETRICS_RESPONSE.CANCELLED
      }
    } catch (e) {
      console.log('biometrics failed with error', e)
      return BIOMETRICS_RESPONSE.FAILED
    }
  } else {
    return BIOMETRICS_RESPONSE.NOT_AVAILABLE
  }
}
