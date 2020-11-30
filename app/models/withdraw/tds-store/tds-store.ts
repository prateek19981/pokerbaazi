import { types } from 'mobx-state-tree'
import { formatNumber } from '../../../services/account-api/utils'

const TdsStore = types
  .model('TdsStore', {
    tdsRequired: types.boolean,
    amount: types.string,
    taxableAmount: types.string,
    nonTaxableAmount: types.string,
    tds: types.string,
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
      self.amount = formatNumber(data.amount)
      self.taxableAmount = formatNumber(data.taxableAmount)
      self.nonTaxableAmount = formatNumber(data.nonTaxableAmount)
      self.tds = formatNumber(data.tds)
      self.intAmount = data.amount
    }

    return { updateTdsDetails }
  })

export default TdsStore
