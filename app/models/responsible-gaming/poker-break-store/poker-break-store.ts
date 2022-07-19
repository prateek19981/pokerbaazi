import { Sentry } from '@services'
import { types, flow } from 'mobx-state-tree'

import { Api } from '../../../services/account-api/network/api'
import { SNACKBAR_STATUS, DIALOG_STATE } from '@constants'
import { withRootStore } from '../../extensions/with-root-store'

const options = types.model('options', {
  label: types.string,
  value: types.string,
})

const PokerBreakStore = types
  .model('PokerBreakStore', {
    pokerBreakOptionList: types.array(options),
    // selectedOption: options,
    defaultOption: options,
  })
  .extend(withRootStore)
  .volatile(() => ({
    isPokerBreakDataLoading: true,
    isPostPokerBreakDataLoading: false,
    isSelfExcluded: false,
    selectedOption: { label: '', value: '' }
  }))
  .actions((self) => {
    const updatePokerBreakData = (pokerStoreData) => {
      self.pokerBreakOptionList = pokerStoreData.options
    }

    const updateSelectedOption = (value) => {
      self.selectedOption = value
    }

    const updateSelfExclusionStatus = (status: boolean) => {
      self.isSelfExcluded = status
    }

    const onCancelClick = () => {
      const { value = '', label = '' } = self.defaultOption
      self.selectedOption = { label, value }
    }

    const getPokerBreakData = flow(function* (screenId: string) {
      self.isPokerBreakDataLoading = true
      try {
        const data = yield Api.getPokerBreakData()
        const { msg = {} } = data
        const { pokerBreakOptionList } = msg
        self.isPokerBreakDataLoading = false
        updatePokerBreakData(pokerBreakOptionList)
      } catch (error) {
        self.isPokerBreakDataLoading = false
        self.rootStore.showApiError({ error, defaultError: 'getPokerBreakDataFailed', sentryLogText: 'getPokerBreakData' })
      }
    })

    const postPokerBreakData = flow(function* (screenId: string, customDate: string) {
      const updatedSelectedValue = {
        'poker_break': self.selectedOption.value,
        'custom_date': customDate
      }
      try {
        self.isPostPokerBreakDataLoading = true
        yield Api.putResponsibleGamingData(updatedSelectedValue)
        self.isPostPokerBreakDataLoading = false
        updateSelfExclusionStatus(true)
      } catch (error) {
        self.isPostPokerBreakDataLoading = false
        self.rootStore.showApiError({ error, defaultError: 'selfExclusionFailed', sentryLogText: 'putResponsibleGamingData' })
        // TODO: Logout user
        // rootStore.userStore.logout()
      }
    })

    return {
      updatePokerBreakData,
      updateSelectedOption,
      getPokerBreakData,
      postPokerBreakData,
      onCancelClick,
      updateSelfExclusionStatus
    }
  })

export default PokerBreakStore
