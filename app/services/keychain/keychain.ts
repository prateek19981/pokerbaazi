import * as KeychainService from 'react-native-keychain'

export const Keychain = {
  save: async (username, password) => {
    try {
      await KeychainService.setGenericPassword(username, password, {
        accessControl: KeychainService.ACCESS_CONTROL.DEVICE_PASSCODE,
        service: username
      })
    } catch (err) {}
  },

  get: async (service) => {
    try {
      const options = {
        authenticationPrompt: {
          title: 'Authentication needed',
          subtitle: 'Subtitle',
          description: 'Some descriptive text',
          cancel: 'Cancel',
        },
        service
      }
      const credentials = await KeychainService.getGenericPassword(options)
      return credentials
    } catch (err) {
      return err
      // console.log(err)
    }
  },

  reset: async (service) => {
    try {
      await KeychainService.resetGenericPassword({ service })
    } catch (err) {}
  },
}
