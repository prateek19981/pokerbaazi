import { types } from 'mobx-state-tree'
import { TransactionData } from '../wallet-transaction-old/wallet-transaction-data-store'
export const WalletTransactionStoreData = {
  selectedIndex: 0,
  transactions: [],
  offset: 0,
  limit: 0,
  totalPages: 0,
}
