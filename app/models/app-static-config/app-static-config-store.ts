import { types, flow } from 'mobx-state-tree'
import { Sentry } from '@services'
import { Api } from '../../services/account-api/network/api'
import { string } from 'react-native-redash'

export const AppStaticConfigData = {
  chatPhrases: [
    'Thanks Bro',
    'I won. Wow!',
    'I wanna go all-in',
    'Such a big fish',
    'Lucky you',
    'Impossible Call !',
  ],
  voiceMaxDuration: 10,
  bannedState: [
    "Andhra Pradesh",
    "Assam",
    "Odisha",
    "Telangana"
  ],
  suggestedAddCashAmounts: [1000, 3000, 5000]
}

export const AppStaticConfigModel = types
  .model('AppStaticConfig', {
    chatPhrases: types.frozen<string[]>(AppStaticConfigData.chatPhrases),
    voiceMaxDuration: types.frozen<number>(AppStaticConfigData.voiceMaxDuration),
    bannedState: types.frozen<string[]>(AppStaticConfigData.bannedState),
    suggestedAddCashAmounts: types.frozen<number[]>(AppStaticConfigData.suggestedAddCashAmounts),
  })
  .actions((self) => ({
    fetchAppStaticConfig: flow(function* () {
      try {
        const response = yield Api.getAppStaticConfig()
        self.chatPhrases = response?.msg?.chatConfig?.chatPhrases
        self.voiceMaxDuration = response?.msg?.chatConfig?.voiceMaxDuration
        self.bannedState = response?.msg?.cashierConfig?.bannedStates
        self.suggestedAddCashAmounts = response?.msg?.cashierConfig?.suggestedAddCashAmounts
      } catch (err) {
        Sentry.log(`Fetch static app config: ${err}`)
      }
    })
  }))
