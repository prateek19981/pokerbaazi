import { Sentry } from '@services'
import { types, flow } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { SnackbarModel, SnackbarStatusEnum } from '../constants'
const codeInformation = types.model('codeInformation', {
  code: types.identifier,
  title: types.string,
  description: types.string,
})

const staticStore = types
  .model('staticStore', {
    codes: types.map(codeInformation),
    snackbars: types.map(SnackbarModel),
  })
  .volatile(() => ({
    isLoading: false,
  }))
  .actions((self) => {
    const getStaticData = flow(function* (screenId: string) {
      try {
        self.isLoading = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        // To load static content like iframe link
        const { msg } = yield Api.getStaticContent()
        self.isLoading = false
        const allCodes = msg.response.data
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        allCodes.forEach((code) => {
          const codeData: any = Object.values(code)[0]
          self.codes.put({
            ...codeData,
            code: Object.keys(code)[0],
          })
        })
      } catch (error) {
        console.info('Failed to static contents', error)
        Sentry.log(`Failed to static contents: ${JSON.stringify({ error })}`)
        self.isLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getStaticDataFailed' })
        // console.log('account-api-invokes.getStaticData.failed')
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return { getStaticData, clearRequests, removeRequest }
  })
  .views((self) => ({
    getCashTableLimitContent() {
      return self.codes.get('cash_table_limit')
    },
    getOFCTableLimitContent() {
      return self.codes.get('ofc_table_limit')
    },
    getPokerBreakContent() {
      return self.codes.get('poker_break')
    },
    getTdsPolicyWithdrawCommissionContent() {
      return self.codes.get('tds_policy_withdraw_commission')
    },
    getTDSPolicyWithdrawContent() {
      return self.codes.get('tds_policy_withdraw')
    },
  }))

export default staticStore
