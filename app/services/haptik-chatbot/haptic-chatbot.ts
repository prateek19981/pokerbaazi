import { NativeModules } from 'react-native'
import { config } from '@config'

const HaptikChatBot = NativeModules.HaptikChatBot

export const ChatBot = {
  startChat: (uuid, userName, mobile, email, customData = {}, launchMessage = "") => {
    HaptikChatBot.startChat({
      uuid: String(uuid),
      userName: String(userName),
      mobile: String(mobile || ''),
      email: String(email || ''),
      signupType: 'third_party',
      privacyPolicyUrl: config.SECURITY_PRIVACY_POLICY,
      ...customData,
      launchMessage: String(launchMessage)
    })
  },

  startChatGuest: () => {
    // HaptikChatBot.startChatGuest()
  },

  logout: () => {
    return HaptikChatBot.logout()
  }
}
