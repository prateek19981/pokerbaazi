import { Api } from '../../services/account-api/network/api'
import { flow, types } from 'mobx-state-tree'

export const TdsCertificateModel = types
  .model('TdsCertificateModel')
  .volatile(() => ({
    certificates: [],
    isTdsCertificateLoading: true,
    errorMessage: ''
  }))
  .actions(self => ({
    fetchCertificates: flow(function*(financialYear: string) {

      const params = [{ key: 'financial_year', value: financialYear }]

      self.isTdsCertificateLoading = true

      try {
        const { msg } = yield Api.getTdsCertificate(params)
        self.certificates = msg.tdsList
        self.isTdsCertificateLoading = false

      } catch (error) {
        self.certificates = []
        self.isTdsCertificateLoading = false
      }
    }),
  }))
