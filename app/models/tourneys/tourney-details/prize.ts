import { Instance, types } from 'mobx-state-tree'

export const TourneyPrizeModel = types.model('MainTourneyDetails').props({
  label: types.number,
  value: types.string,
  visible: types.boolean,
})

export interface TourneyPrize extends Instance<typeof TourneyPrizeModel> {}
