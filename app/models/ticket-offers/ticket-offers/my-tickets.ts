import { types } from 'mobx-state-tree'

export enum StackType {
  MULTIPLE = 'multiple',
  SINGLE = 'single',
}

const MyTickets = types.model('MyTickets', {
  buyIn: types.string,
  dateTime: types.string,
  desc: types.string,
  expiresIn: types.string,
  id: types.string,
  name: types.string,
  rewards: types.string,
  source: types.string,
  ticketLeft: types.string,
  type: types.string,
  used: types.boolean,
  stackType: types.optional(
    types.enumeration('StackType', [StackType.SINGLE, StackType.MULTIPLE]),
    StackType.SINGLE,
  ),
})

export default MyTickets
