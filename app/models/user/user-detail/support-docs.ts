import { types } from 'mobx-state-tree'

const SupportedDocuments = types.model('SupportedDocuments', {
  filePath: types.string,
  verificationStatus: types.number,
  docUpdatedDate: types.string,
})

export default SupportedDocuments
