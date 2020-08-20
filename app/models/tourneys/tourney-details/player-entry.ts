import { Instance, types } from 'mobx-state-tree'

export const TourneyPlayerEntryModel = types.model('TourneyPlayerEntry').props({
  rank: types.maybeNull(types.number),
  userName: types.maybe(types.string),
  walletAmount: types.maybeNull(types.number),
  bountyAmount: types.maybeNull(types.number),
})

export interface TourneyPlayerEntry extends Instance<typeof TourneyPlayerEntryModel> {}
