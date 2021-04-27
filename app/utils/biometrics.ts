import * as LocalAuthentication from 'expo-local-authentication'
import { Alert } from 'react-native'
import { Storage } from './storage'
import { Device } from './device'
import { config } from '@config'
import { translate } from '@translate'

// TODO: Remove console logs from this file

export const checkBiometrics = async () => {
  const biometricOptions = {
    "promptMessage": "Authentication",
    "cancelLabel": "Cancel",
    "fallbackLabel": "Use other ways",
    "disableDeviceFallback": true
  }

  if (await LocalAuthentication.hasHardwareAsync()) {
    console.log('Has biometric')
    if (await LocalAuthentication.isEnrolledAsync()) {
      console.log('has enrolled for biometric')
      const localBiometricResult = await LocalAuthentication.authenticateAsync(biometricOptions)
      console.log('localBiometricResult', localBiometricResult)
      if (localBiometricResult.success) {
        console.log('biometric successfull')
        await Storage.saveString(config.BIOMETRICS_CONFIG.biometricsEnabledKey, config.BIOMETRICS_CONFIG.biometricsEnabled, Device.isRelease)
        return true
      } else {
        console.log('biometric un-successfull')
      }
    } else {
      console.log('NOT enrolled for biometric')
    }
  } else {
    console.log('Does not have biometric')
  }
  await Storage.saveString(config.BIOMETRICS_CONFIG.biometricsEnabledKey, config.BIOMETRICS_CONFIG.biometricsDisabled, Device.isRelease)
  return false
}

export const saveCredentialsInStorage = async (username, password) => {
  console.log('saveCredentialsInStorage')

  const SECURE_STORAGE_USER_CREDENTIALS = 'USER_CREDENTIALS'
  const SECURE_STORAGE_USER_SESSION_DATA = 'USER_SESSION_DATA'

  const userCredentials = { username, password }
  const credentialListFromStorage = (await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, Device.isRelease)) || []
  const credentialListToSave = [
    userCredentials,
    ...credentialListFromStorage.filter(item => item.username.toLowerCase() !== username.toLowerCase()),
  ]
  await Storage.save(SECURE_STORAGE_USER_CREDENTIALS, credentialListToSave, Device.isRelease)
}

export const authenticateBiometricsLoad = async () => {
  const biometricsEnabled = await Storage.loadString(config.BIOMETRICS_CONFIG.biometricsEnabledKey, Device.isRelease)
  if (biometricsEnabled && biometricsEnabled === config.BIOMETRICS_CONFIG.biometricsEnabled) {
    const validateBiometrics = await checkBiometrics()
    console.log('validateBiometrics', validateBiometrics)
    if (validateBiometrics) return true
  }
  return false
}

export const authenticateBiometricsSave = async (shouldSave = false, username, password) => {
  console.log('authenticateBiometricsSave')
  const biometricsEnabled = await Storage.loadString(config.BIOMETRICS_CONFIG.biometricsEnabledKey, Device.isRelease)
  if (biometricsEnabled && biometricsEnabled === config.BIOMETRICS_CONFIG.biometricsEnabled) {
    console.log('User has ALREADY OPTED for enabling biometrics, should we save creds?: shouldSave', shouldSave)
    shouldSave && saveCredentialsInStorage(username, password)
  } else if (biometricsEnabled && biometricsEnabled !== config.BIOMETRICS_CONFIG.biometricsEnabled) {
    console.log('User has NOT YET OPTED for enabling biometrics, going to ask user now if he wants to enable')
    Alert.alert(
      translate(`commonMessage.enableBiometrics`),
      translate(`commonMessage.enableBitmetricsLogin`),
      [
        {
          text: "No",
          style: "cancel",
          onPress: () => {
            console.log('User DID NOT OPT for enabling biometrics')
            Storage.saveString(config.BIOMETRICS_CONFIG.biometricsEnabledKey, config.BIOMETRICS_CONFIG.biometricsDisabled, Device.isRelease)
          }
        },
        {
          text: "Yes",
          style: "default",
          onPress: async () => {
            console.log('User OPTED for enabling biometrics')
            if (await checkBiometrics()) {
              Storage.saveString(config.BIOMETRICS_CONFIG.biometricsEnabledKey, config.BIOMETRICS_CONFIG.biometricsEnabled, Device.isRelease)
              console.log('Should we save creds?: shouldSave', shouldSave)
              shouldSave && saveCredentialsInStorage(username, password)
            }
          }
        }
      ]
    )
  }
}
