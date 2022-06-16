import { NativeModules } from 'react-native'

export const HaptikChatbotServices = {
  launchCustomSignUpConversation: (uuid, userName, mobile) => {
    // return {"status": true}
    return NativeModules.RNHapticChatbot.launchCustomSignUpConversation(uuid, userName, mobile)
  },

  userLoggedOut: () => {
    return NativeModules.RNHapticChatbot.userLoggedOut()
  }
}
