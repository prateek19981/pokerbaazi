import { types } from 'mobx-state-tree'

export const UserTicketsData = types.model('UserTicketsData', {
  ticketId: types.number,
  source: types.string,
  used: types.boolean,
  expireOn: types.string,
  buyIn: types.boolean,
})

export const UserPastTicketsData = types.model('UserPastTicketsData', {
  ticketId: types.number,
  source: types.string,
  used: types.boolean,
  expireOn: types.string,
  buyIn: types.number,
  name: types.string,
  typeId: types.number,
  type: types.string,
  startDate: types.string,
})

export const UserTicketsModel = types.model('UserTicketsModel', {
  name: types.string,
  typeId: types.number,
  type: types.string,
  startDate: types.string,
  expireOn: types.string,
  buyIn: types.number,
  tickets: types.array(UserTicketsData),
  // id: types.identifier,
})

export const UserTicketsConstants = {
  DEFAULT_OFFSET: 0,
  INCREASED_OFFSET: 50,
  DEFAULT_LIMIT: 50,
  STANDARD_LIMIT: 10,
}
