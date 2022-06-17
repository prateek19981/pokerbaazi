import { NativeModules } from 'react-native'

const HaptikChatBot = NativeModules.HaptikChatBot

export const ChatBot = {
  startChat: (uuid, userName, mobile, email) => {
    HaptikChatBot.startChat({
      uuid: String(uuid),
      userName: String(userName),
      mobile: String(mobile || ''),
      email: String(email || ''),
      signupType: 'third_party'
    })
  },

  startChatGuest: () => {
    HaptikChatBot.startChatGuest()
  },

  logout: () => {
    return HaptikChatBot.logout()
  }
}
