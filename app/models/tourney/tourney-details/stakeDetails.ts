import { Instance, types } from 'mobx-state-tree'

export const StakeDetailsModel = types.model(' StakeDetails').props({
  level: types.number,
  levelPeriod: types.number,
  smallBlind: types.number,
  bigBlind: types.number,
  ante: types.number,
})
export interface StakeDetails extends Instance<typeof StakeDetailsModel> {}
