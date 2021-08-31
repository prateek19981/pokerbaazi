import { types, flow } from 'mobx-state-tree'
import { Api } from '../../services/account-api/network/api'
import { SNACKBAR_STATUS } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'

export const FantasyGameModel = types
  .model('FantasyGame')
  .extend(withRootStore)
  .volatile(() => ({
    gameUrl: ''
  }))
  .actions((self) => ({
    fetchGameUrl: flow(function* (screenId: string) {
      try {
        const data = yield Api.getFantasyGameUrl()
        self.gameUrl = data?.msg?.url || ''
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getPromoCodesFailed', sentryLogText: 'getFantasyGameUrl' })
      }
    }),
    clearGameUrl: () => {
      self.gameUrl = ''
    }
  }))
