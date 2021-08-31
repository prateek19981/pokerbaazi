import { types, flow } from 'mobx-state-tree'

import { SNACKBAR_STATUS } from '@constants'
import { Api, Sentry } from '@services'

import { withRootStore } from '../../models/extensions/with-root-store'

const CodeInfoModel = types.model('CodeInfo', {
  code: types.identifier,
  title: types.string,
  description: types.string,
})

export const StaticDataModel = types
  .model('StaticData', {
    codes: types.map(CodeInfoModel),
  }).extend(withRootStore)
  .volatile(() => ({
    isLoading: false,
  }))
  .actions((self) => ({
    getStaticData: flow(function* (screenId: string) {
      try {
        self.isLoading = true
        // To load static content like iframe link
        const { msg } = yield Api.getStaticContent()
        self.isLoading = false
        const allCodes = msg.response.data
        allCodes.forEach((code) => {
          const codeData: any = Object.values(code)[0]
          self.codes.put({ ...codeData, code: Object.keys(code)[0] })
        })
      } catch (error) {
        console.info('Failed to static contents', error)
        Sentry.log(`Failed to static contents: ${error}`)
        self.isLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getStaticDataFailed' })
      }
    })

  }))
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

export type StaticStoreTypes = typeof StaticDataModel.Type;
