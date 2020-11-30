import { types } from 'mobx-state-tree'

const Account = types.model('Account', {
  verificationStatus: types.number,
  accountHolderName: types.string,
  accountType: types.string,
  accountNumber: types.string,
  ifscCode: types.string,
  bankName: types.string,
  branchName: types.string,
  docUpdatedDate: types.string,
})

export default Account
