import { types } from 'mobx-state-tree'

const TransactionData = types.model('TransactionData', {
  amount: types.number,
  balance: types.number,
  date: types.string,
  status: types.maybeNull(types.string),
  subType: types.string,
  transId: types.string,
  depositCode: types.maybeNull(types.string),
  isFraud: types.maybeNull(types.boolean)
})

export default TransactionData
