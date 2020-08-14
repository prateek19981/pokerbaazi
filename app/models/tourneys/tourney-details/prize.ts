import { types } from 'mobx-state-tree'

export const TourneyPrizeModel = types.model('MainTourneyDetails').props({
  label: types.number,
  value: types.string,
  visible: types.boolean,
})
