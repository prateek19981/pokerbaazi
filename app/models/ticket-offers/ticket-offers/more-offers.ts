import { types } from 'mobx-state-tree'

const MoreOffers = types.model('MoreOffers', {
  id: types.string,
  text: types.string,
})

export default MoreOffers
