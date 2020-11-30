import { types } from 'mobx-state-tree'

const documents = types.model('document', {
  documentType: types.string,
  documentNumber: types.maybeNull(types.number),
  verificationStatus: types.number,
  docUpdatedDate: types.string,
})

const address = types.model('address', {
  addressFirst: types.string,
  addressSecond: types.string,
  city: types.string,
  state: types.string,
  country: types.string,
  pinCode: types.string,
  verificationStatus: types.number,
  docUpdatedDate: types.string,
})

const AddressProof = types.model('KycDetail', {
  documents: documents,
  address: address,
})

export default AddressProof
