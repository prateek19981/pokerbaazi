import { Api } from '@services'
import { flow, types, ModelActions } from 'mobx-state-tree'

import { withRootStore } from '../../extensions/with-root-store'

const baaziCareActions = (self): ModelActions => ({
  updateConcernMessage: (updatedValue): void => {
    self.concernMessage = updatedValue
  },
  updateIsLoading: (state): void => {
    self.isLoading = state
  },
  postRaiseRequest: flow(function *() {
    const payload = { request_messg: self.concernMessage }
    try {
      yield Api.postRaiseRequest(payload)
      return null
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'postRaiseARequestFailed', sentryLogText: 'postRaiseARequestFailed' })
      return { error: true, errorMessage: 'postRaiseARequestFailed' }
    }
  })
})

export const BaaziCareStore = types
  .model('BaaziCareStore')
  .extend(withRootStore)
  .actions(baaziCareActions)
  .volatile(() => ({
    concernMessage: '',
    isLoading: false
  }))
