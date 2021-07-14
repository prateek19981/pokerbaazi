import { types, flow } from 'mobx-state-tree'
import { Sentry } from '@services'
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
  voiceMaxDuration: 10
}

export const AppStaticConfigModel = types
  .model('AppStaticConfig', {
    chatPhrases: types.frozen<string[]>(AppStaticConfigData.chatPhrases),
    voiceMaxDuration: types.frozen<number>(AppStaticConfigData.voiceMaxDuration)
  })
  .actions((self) => ({
    fetchAppStaticConfig: flow(function* () {
      try {
        const response = yield Api.getAppStaticConfig()
        self.chatPhrases = response?.msg?.chatConfig?.chatPhrases
        self.voiceMaxDuration = response?.msg?.chatConfig?.voiceMaxDuration
      } catch (err) {
        Sentry.log(`Fetch static app config: ${err}`)
      }
    })
  }))
