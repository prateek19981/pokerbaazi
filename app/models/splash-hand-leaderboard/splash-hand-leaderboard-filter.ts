import { types } from 'mobx-state-tree'

export const defaultFilterValues = {
  holdem: false,
  plo: false,
  superHoldem: false,
  buyInLow: false,
  buyInMid: false,
  buyInHigh: false,
}

const filterActions = (self) => ({
  resetFilter: () => {
    Object.assign(self, defaultFilterValues)
  },

  applyFilter: (filter) => {
    Object.assign(self, filter)
  },
})

const filterViews = (self) => ({

  get isBuyInFilterEnabled() {
    return self.buyInLow || self.buyInMid || self.buyInHigh
  },

  get numberOfFilters() {
    let counter = 0
    self.holdem && counter++
    self.plo && counter++
    self.superHoldem && counter++
    self.buyInLow && counter++
    self.buyInMid && counter++
    self.buyInHigh && counter++
    return counter
  },

  get getPayload() {
    const stake: Array<string> = []
    const miniGameType: Array<string> = []
    const payload: Array<{ key: string; value: string }> = []
    if (self.buyInHigh) stake.push('HIGH')
    if (self.buyInLow) stake.push('LOW')
    if (self.buyInMid) stake.push('MID')
    if (self.holdem) miniGameType.push('TEXAS_HOLDEM')
    if (self.plo) miniGameType.push('PLO4', 'PLO5', 'PLO6')
    if (self.superHoldem) miniGameType.push('SUPER_HOLDEM')
    stake.forEach((item) => {
      payload.push({ key: 'stake[]', value: item })
    })
    miniGameType.forEach((item) => {
      payload.push({ key: 'miniGameType[]', value: item })
    })

    return payload
  }

})

export const FilterDetail = types.model('FilterDetail')
  .actions(filterActions)
  .views(filterViews)
  .props(defaultFilterValues)
