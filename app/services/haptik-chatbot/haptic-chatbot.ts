import { NativeModules } from 'react-native'
import { config } from '@config'

const HaptikChatBot = NativeModules.HaptikChatBot

export const ChatBot = {
  startChat: (uuid, userName, mobile, email, firstName, lastName) => {
    HaptikChatBot.startChat({
      uuid: String(uuid),
      userName: String(userName),
      mobile: String(mobile || ''),
      email: String(email || ''),
      signupType: 'third_party',
      firstName: String(firstName || 'NA'),
      lastName: String(lastName || 'NA'),
      privacyPolicyUrl: config.SECURITY_PRIVACY_POLICY
    })
  },

  startChatGuest: () => {
    HaptikChatBot.startChatGuest()
  },

  logout: () => {
    return HaptikChatBot.logout()
  }
}
