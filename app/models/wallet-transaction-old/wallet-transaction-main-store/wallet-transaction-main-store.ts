import { types } from 'mobx-state-tree'

import { WALLET_TRANSACTION_CONSTANTS } from '../../../services/account-api/constants'
import { TransactionSubTypes } from '../wallet-transaction-sub-store'

const TransactionTypes = types
  .model('TransactionTypes', {
    apiKey: types.string,
    id: types.number,
    transKey: types.string,
    selectedIndex: types.number,
    transactionSubTypes: types.array(TransactionSubTypes),
  })
  .views((self) => ({
    /**
     * gives the filter tab list
     */
    getTabData() {
      return self.transactionSubTypes.map((item) => ({
        id: item.id,
        transKey: item.transKey,
        apiKey: item.apiKey,
      }))
    },
    /**
     * gives the data of the active tab
     */
    getSelectedSubTransactionType() {
      return self.transactionSubTypes[self.selectedIndex]
    },
  }))
  .actions((self) => {
    /**
     * setSelectedIndex indicates the active filter tab index
     */
    const setSelectedIndex = (screenId: string, index: number) => {
      // console.log("in main store: ", self.transactionSubTypes.length, index, self.apiKey)
      // Needed to reset sub category
      index <= 2 && self.transactionSubTypes.length > index ? (self.selectedIndex = index) : (self.selectedIndex = 0)
      self.transactionSubTypes[self.selectedIndex].resetOffset()
      self.transactionSubTypes[self.selectedIndex].reset() // On change filter need to reset list
      // console.log("fetching from main store: ")
      self.transactionSubTypes[self.selectedIndex].fetchData(screenId, self.apiKey, WALLET_TRANSACTION_CONSTANTS.DEFAULT_OFFSET)
    }
    return { setSelectedIndex }
  })

export default TransactionTypes
