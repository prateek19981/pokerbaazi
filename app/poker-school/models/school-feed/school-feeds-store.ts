import { flow, types } from 'mobx-state-tree'
import { SNACKBAR_STATUS } from '@constants'
import { Api } from '../../../services/account-api/network/api'
import { Sentry } from '@services'
import { userData as defaultUserData } from './school-feed-data'
import { withRootStore } from '../../../models/extensions/with-root-store'

const SchoolFeeds = types
  .model('SchoolFeedsStore', {}).extend(withRootStore)
  .volatile(() => ({
    feeds: [],
    totalRecords: 0,
    isUserDetailLoading: true,
  }))
  .actions(self => ({
    fetchFeeds: flow(function* (screenId: string) {
      try {
        // self.feeds = []
        const { msg } = yield Api.getSchoolFeedDetails()
        self.feeds = msg
        // return null
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.winnerListFailed',
        }
        Sentry.log(`Fetch tournament winners list: ${{ error: snackbarData, id: screenId }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
        // return null
      }
    }),
  }))

export default SchoolFeeds
