import { types } from 'mobx-state-tree'
import { formatNumber } from '../../../services/account-api/utils'

const TdsStore = types
  .model('TdsStore', {
    tdsRequired: types.boolean,
    amount: types.number,
    taxableAmount: types.number,
    nonTaxableAmount: types.number,
    tds: types.number,
    fee: types.number
  })
  .volatile(() => ({
    intAmount: 0,
  }))
  .actions((self) => {
    /**
     * updates the model values
     */
    const updateTdsDetails = (data) => {
      self.tdsRequired = data.tdsRequired
      self.amount = data.amount
      self.taxableAmount = data.taxableAmount
      self.nonTaxableAmount = data.nonTaxableAmount
      self.tds = data.tds
      self.intAmount = data.amount
      self.fee = data.fee
    }

    return { updateTdsDetails }
  })

export default TdsStore
