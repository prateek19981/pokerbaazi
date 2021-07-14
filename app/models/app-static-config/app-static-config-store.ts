import { types, flow } from 'mobx-state-tree'
import { Sentry } from '@services'
import { Api } from '../../services/account-api/network/api'

export const AppStaticConfigData = {
  chatPhrases: [],
}

export const AppStaticConfigModel = types
  .model('AppStaticConfig', {
    chatPhrases: types.maybe(types.frozen())
  })
  .actions((self) => ({
    fetchAppStaticConfig: flow(function* () {
      try {
        const response = yield Api.getAppStaticConfig()
        self.chatPhrases = response?.msg?.chatPhrases
      } catch (err) {
        Sentry.log(`Fetch static app config: ${err}`)
      }
    })
  }))
