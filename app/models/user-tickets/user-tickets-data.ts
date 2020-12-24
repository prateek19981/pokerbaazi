import { types } from 'mobx-state-tree'

export const UserTicketsData = types.model('UserTicketsData', {
  ticketId: types.number,
  source: types.string,
  used: types.boolean,
  expireOn: types.string,
  buyIn: types.boolean,
})

export const UserTicketsModel = types.model('UserTicketsModel', {
  name: types.string,
  typeId: types.number,
  type: types.string,
  startDate: types.string,
  buyIn: types.number,
  tickets: types.array(UserTicketsData),
  // id: types.identifier,
})
