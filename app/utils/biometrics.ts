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
    if (await LocalAuthentication.isEnrolledAsync()) {
      // Has enrolled for biometric
      const localBiometricResult = await LocalAuthentication.authenticateAsync(biometricOptions)
      if (localBiometricResult.success) {
        // Biometric successfull
        await Storage.saveString(config.BIOMETRICS_CONFIG.biometricsEnabledKey, config.BIOMETRICS_CONFIG.biometricsEnabled, Device.isRelease)
        return true
      } else {
        // Biometric un-successfull
      }
    } else {
      // Not enrolled for biometric
    }
  } else {
    // Does not have biometric
  }
  await Storage.saveString(config.BIOMETRICS_CONFIG.biometricsEnabledKey, config.BIOMETRICS_CONFIG.biometricsDisabled, Device.isRelease)
  return false
}

export const saveCredentialsInStorage = async (username, password) => {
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
    if (validateBiometrics) return true
  }
  return false
}

export const authenticateBiometricsSave = async (shouldSave = false, username, password) => {
  const biometricsEnabled = await Storage.loadString(config.BIOMETRICS_CONFIG.biometricsEnabledKey, Device.isRelease)
  if (biometricsEnabled && biometricsEnabled === config.BIOMETRICS_CONFIG.biometricsEnabled) {
    // User has ALREADY OPTED for enabling biometrics, should we save creds?: shouldSave', shouldSave
    shouldSave && saveCredentialsInStorage(username, password)
  } else if (biometricsEnabled && biometricsEnabled !== config.BIOMETRICS_CONFIG.biometricsEnabled) {
    // User has NOT YET OPTED for enabling biometrics, going to ask user now if he wants to enable
    Alert.alert(
      translate(`commonMessage.enableBiometrics`),
      translate(`commonMessage.enableBitmetricsLogin`),
      [
        {
          text: "No",
          style: "cancel",
          onPress: () => {
            // User DID NOT OPT for enabling biometrics
            Storage.saveString(config.BIOMETRICS_CONFIG.biometricsEnabledKey, config.BIOMETRICS_CONFIG.biometricsDisabled, Device.isRelease)
          }
        },
        {
          text: "Yes",
          style: "default",
          onPress: async () => {
          // User OPTED for enabling biometrics
            if (await checkBiometrics()) {
              Storage.saveString(config.BIOMETRICS_CONFIG.biometricsEnabledKey, config.BIOMETRICS_CONFIG.biometricsEnabled, Device.isRelease)
              // Should we save creds?: shouldSave
              shouldSave && saveCredentialsInStorage(username, password)
            }
          }
        }
      ]
    )
  }
}
