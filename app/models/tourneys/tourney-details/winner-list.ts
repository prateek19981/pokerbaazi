import { Instance, types } from 'mobx-state-tree'

export const WinnerListModel = types.model('WinnerList').props({
  rank: types.number,
  playerName: types.maybe(types.string),
  winAmount: types.string,
})

export interface WinnerList extends Instance<typeof WinnerListModel> {}
