import { types } from 'mobx-state-tree'

const PastTickets = types.model('PastTickets', {
  buyIn: types.string,
  dateTime: types.string,
  id: types.string,
  name: types.string,
  used: types.boolean,
})

export default PastTickets
