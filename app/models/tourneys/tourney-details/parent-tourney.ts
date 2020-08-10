import { Instance, types } from 'mobx-state-tree'

export const ParentTourneyModel = types.model('ParentTourney').props({
  tourneyPlayerCount: types.number,
  tourneyWinAmount: types.number,
  tourneyStatus: types.number,
  buyIn: types.number,
  entryFee: types.number,
  tourneyName: types.string,
  tourneyStartTime: types.number,
  serverURL: types.string,
  serverId: types.string,
  tourneyId: types.number,
})

export interface ParentTourney extends Instance<typeof ParentTourneyModel> {}
