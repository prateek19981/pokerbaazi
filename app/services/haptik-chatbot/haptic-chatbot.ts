import { NativeModules } from 'react-native'

export const HaptikChatbotServices = {
  launchCustomSignUpConversation: (uuid, userName, mobile) => {
    const chatBotSignUp = NativeModules.RNHapticChatbot.launchCustomSignUpConversation(uuid, userName, mobile)
    /*
    *return {
      "status": true
     }
    */
    return chatBotSignUp
  },

  userLoggedOut: () => {
    const logOut = NativeModules.RNHapticChatbot.userLoggedOut()
    return logOut
  }
}
