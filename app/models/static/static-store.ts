import { Sentry } from '@services'
import { types, flow } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { SnackbarStatusEnum } from '../constants'
import { withRootStore } from '../../models/extensions/with-root-store'

const codeInformation = types.model('codeInformation', {
  code: types.identifier,
  title: types.string,
  description: types.string,
})

const staticStore = types
  .model('staticStore', {
    codes: types.map(codeInformation),
  }).extend(withRootStore)
  .volatile(() => ({
    isLoading: false,
  }))
  .actions((self) => {
    const getStaticData = flow(function* (screenId: string) {
      try {
        self.isLoading = true
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        // To load static content like iframe link
        const { msg } = yield Api.getStaticContent()
        self.isLoading = false
        const allCodes = msg.response.data
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        allCodes.forEach((code) => {
          const codeData: any = Object.values(code)[0]
          self.codes.put({
            ...codeData,
            code: Object.keys(code)[0],
          })
        })
      } catch (error) {
        console.info('Failed to static contents', error)
        Sentry.log(`Failed to static contents: ${error}`)
        self.isLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getStaticDataFailed' })
        // console.log('account-api-invokes.getStaticData.failed')
      }
    })

    return { getStaticData }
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
