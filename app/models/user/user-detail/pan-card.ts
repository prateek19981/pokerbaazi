import { types } from 'mobx-state-tree'

const PanCard = types.model('PanCard', {
  verificationStatus: types.number,
  panNumber: types.string,
  docUpdatedDate: types.string,
})

export default PanCard
