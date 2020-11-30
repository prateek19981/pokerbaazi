import { types } from 'mobx-state-tree'

const TransactionData = types.model('TransactionData', {
  amount: types.number,
  balance: types.number,
  date: types.string,
  status: types.string,
  subType: types.string,
  transId: types.string,
})

export default TransactionData
