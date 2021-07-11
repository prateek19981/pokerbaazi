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
    customDate: types.string,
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

    const updateCustomDate = (data) => {
      self.customDate = data
    }

    const showDialog = (screenId: string, status: DIALOG_STATE, header?: string, message?: string) => {
      self.rootStore.ToasterStore.showDialog({ id: screenId, status, header, message })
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
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.PENDING, error: '' })
      try {
        const data = yield Api.getPokerBreakData()
        const { msg = {} } = data
        const { pokerBreakOptionList } = msg
        self.isPokerBreakDataLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.DONE, error: '' })
        updatePokerBreakData(pokerBreakOptionList)
      } catch (error) {
        const snackbarData = { id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getPokerBreakDataFailed' }
        self.isPokerBreakDataLoading = false
        Sentry.log(`Get poker break data error:${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
        showDialog(screenId, DIALOG_STATE.FAILURE)
      }
    })

    const postPokerBreakData = flow(function* (screenId: string) {
      const updatedSelectedValue = {
        'poker_break': self.selectedOption.value,
        'custom_date': self.customDate
      }
      try {
        self.isPostPokerBreakDataLoading = true
        yield Api.putResponsibleGamingData(updatedSelectedValue)
        self.isPostPokerBreakDataLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.DONE, error: '' })
        updateSelfExclusionStatus(true)
      } catch (error) {
        let errorMessage = 'accountApi.selfExclusionFailed'
        if (error.code === 422063) {
          errorMessage = 'accountApi.selfExclusionDateShouldGreater'
        }
        const snackbarData = { id: screenId, status: SNACKBAR_STATUS.ERROR, error: errorMessage }
        self.isPostPokerBreakDataLoading = false
        Sentry.log(`Post poker break data error:${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
        showDialog(screenId, DIALOG_STATE.FAILURE)
        // TODO: Logout user
        // rootStore.userStore.logout()
      }
    })

    return {
      updatePokerBreakData,
      updateSelectedOption,
      updateCustomDate,
      showDialog,
      getPokerBreakData,
      postPokerBreakData,
      onCancelClick,
      updateSelfExclusionStatus
    }
  })

export default PokerBreakStore
