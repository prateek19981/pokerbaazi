import { types, flow } from 'mobx-state-tree'

import { Sentry } from '@services'
import { translate } from '@translate'

import { Api } from '../../services/account-api/network/api'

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
  suggestedAddCashAmounts: [1000, 3000, 5000],
  registerScreen: {
    title: translate('auth.signUpAndEarnBonus'),
    subTitle: translate('auth.claimYourBonusOnRegistration')
  }
}

export const AppStaticConfigModel = types
  .model('AppStaticConfig', {
    chatPhrases: types.frozen<string[]>(AppStaticConfigData.chatPhrases),
    voiceMaxDuration: types.frozen<number>(AppStaticConfigData.voiceMaxDuration),
    bannedState: types.frozen<string[]>(AppStaticConfigData.bannedState),
    suggestedAddCashAmounts: types.frozen<number[]>(AppStaticConfigData.suggestedAddCashAmounts),
    registerScreen: types.frozen<any>(AppStaticConfigData.registerScreen),
  })
  .actions((self) => ({
    fetchAppStaticConfig: flow(function* () {
      try {
        const response = yield Api.getAppStaticConfig()
        self.chatPhrases = response?.msg?.chatConfig?.chatPhrases
        self.voiceMaxDuration = response?.msg?.chatConfig?.voiceMaxDuration
        self.bannedState = response?.msg?.cashierConfig?.bannedStates
        self.suggestedAddCashAmounts = response?.msg?.cashierConfig?.suggestedAddCashAmounts
        self.registerScreen = response?.msg?.registerScreenConfig
      } catch (err) {
        Sentry.log(`Fetch static app config: ${err}`)
      }
    })
  }))
