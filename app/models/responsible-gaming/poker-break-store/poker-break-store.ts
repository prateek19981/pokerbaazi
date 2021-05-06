import { Sentry } from '@services'
import { types, getRoot, flow } from 'mobx-state-tree'

import { Api } from '../../../services/account-api/network/api'
import { SnackbarModel, SnackbarStatusEnum, DialogStateEnum, DialogModel, typeOfDialogStatus } from '../../constants'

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
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
  })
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

    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string) => {
      self.dialogs.put({ id: screenId, status, header, message })
    }

    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
    }

    const uppdateSelfExclusionStatus = (status: boolean) => {
      self.isSelfExcluded = status
    }

    const onCancelClick = () => {
      const { value = '', label = '' } = self.defaultOption
      self.selectedOption = { label, value }
    }

    const getPokerBreakData = flow(function* (screenId: string) {
      self.isPokerBreakDataLoading = true
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        const data = yield Api.getPokerBreakData()
        const { msg = {} } = data
        const { pokerBreakOptionList } = msg
        self.isPokerBreakDataLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        updatePokerBreakData(pokerBreakOptionList)
      } catch (error) {
        const snackbarData = { id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getPokerBreakDataFailed' }
        self.isPokerBreakDataLoading = false
        Sentry.log(`Get poker break data error:${JSON.stringify({ error: snackbarData })}`)
        self.snackbars.put(snackbarData)
        showDialog(screenId, DialogStateEnum.FAILURE)
      }
    })

    const postPokerBreakData = flow(function* (screenId: string) {
      const transKey = 'message.responsibleGaming.pokerBreak'
      const updatedSelectedValue = {
        'poker_break': self.selectedOption.value,
        'custom_date': self.customDate
      }
      try {
        self.isPostPokerBreakDataLoading = true
        const { msg } = yield Api.putResponsibleGamingData(updatedSelectedValue)
        const { response } = msg
        const { data } = response
        const { update_status: status } = data
        self.isPostPokerBreakDataLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        uppdateSelfExclusionStatus(true)
      } catch (error) {
        let errorMessage = 'accountApi.selfExclusionFailed'
        if (error.code === 422063) {
          errorMessage = 'accountApi.selfExclusionDateShouldGreater'
        }
        const snackbarData = { id: screenId, status: SnackbarStatusEnum.ERROR, error: errorMessage }
        self.isPostPokerBreakDataLoading = false
        Sentry.log(`Post poker break data error:${JSON.stringify({ error: snackbarData })}`)
        self.snackbars.put(snackbarData)
        showDialog(screenId, DialogStateEnum.FAILURE)
        // TODO: Logout user
        // rootStore.userStore.logout()
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return {
      updatePokerBreakData,
      updateSelectedOption,
      updateCustomDate,
      showDialog,
      hideDialog,
      getPokerBreakData,
      postPokerBreakData,
      clearRequests,
      removeRequest,
      onCancelClick,
      uppdateSelfExclusionStatus
    }
  })

export default PokerBreakStore
