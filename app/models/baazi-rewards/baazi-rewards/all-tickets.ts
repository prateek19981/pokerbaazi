import { types } from 'mobx-state-tree'

const AllTickets = types.model('AllTickets', {
  amount: types.string,
  details: types.string,
})

export default AllTickets
