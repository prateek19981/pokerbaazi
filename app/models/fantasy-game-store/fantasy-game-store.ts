import { types, flow } from 'mobx-state-tree'
import { Api } from '../../services/account-api/network/api'
import { SNACKBAR_STATUS } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'

const FantasyGameStore = types
  .model('FantasyGameStore', {})
  .extend(withRootStore)
  .volatile(() => ({}))
  .actions((self) => {
    const getGameUrl = flow(function* (screenId: string) {
      try {
        const data = yield Api.getFantasyGameUrl()
        return data?.msg?.url
      } catch (error) {
        const snackbarData = { id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getPromoCodesFailed' }
        Sentry.log(`Error while fetching fantasy game url: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    })
    return { getGameUrl }
  })

export default FantasyGameStore
