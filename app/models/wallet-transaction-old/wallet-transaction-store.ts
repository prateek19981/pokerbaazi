import { types } from 'mobx-state-tree'

import { TransactionTypes } from './wallet-transaction-main-store'
import { WALLET_TRANSACTION_CONSTANTS } from '../../services/account-api/constants'

const WalletTransaction = types
  .model('WalletTransaction', {
    selectedIndex: types.number,
    transactionTypes: types.array(TransactionTypes),
  })
  .views((self) => ({
    /**
     * gives the header tab list
     */
    getTabData() {
      return self.transactionTypes.map((item) => ({
        id: item.id,
        transKey: item.transKey,
        apiKey: item.apiKey,
      }))
    },
    /**
     * gives the data of the active tab
     */
    getSelectedTransactionType() {
      return self.transactionTypes[self.selectedIndex]
    },
  }))
  .actions((self) => ({
    /**
     * setSelectedIndex indicates the active header tab index
     */
    setSelectedIndex(screenId: string, index: number) {
      // console.log("setSelectedIndex: wallet-store", screenId, index)
      index <= 2 ? (self.selectedIndex = index) : (self.selectedIndex = 0)
      // Reset data on tab change
      self.transactionTypes[self.selectedIndex]
        .getSelectedSubTransactionType()
        .reset()
      const type = self.transactionTypes[self.selectedIndex].apiKey
      // console.log("in wallet-store: type", type)
      self.transactionTypes[self.selectedIndex].getSelectedSubTransactionType().resetOffset()
      // console.log("fetching from wallet transaction store")
      self.transactionTypes[self.selectedIndex]
        .getSelectedSubTransactionType()
        .fetchData(screenId, type, WALLET_TRANSACTION_CONSTANTS.DEFAULT_OFFSET)
    },
    updateSelectedIndex(screenId: string, index: number) {
      index <= 2 ? (self.selectedIndex = index) : (self.selectedIndex = 0)
    },
  }))

export default WalletTransaction
