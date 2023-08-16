export const CASH_GAME_FILTERS = [
  { title: 'HOLD\'EM', key: 'gameTypeTexas', enabled: true },
  { title: 'PLO', key: 'gameTypePlo', enabled: true },
  { title: 'SUPER HOLD\'EM', key: 'superHoldem', enabled: true },
  { title: 'Low', key: 'blindsLow', enabled: true },
  { title: 'Mid', key: 'blindsMid', enabled: true },
  { title: 'High', key: 'blindsHigh', enabled: true },
  { title: '⭐ VIP Games', key: 'vip', enabled: false },
  { title: '⚡FAST', key: 'flash', enabled: false },
]

export const AOF_FILTERS = [
  { title: 'HOLD\'EM', key: 'gameTypeTexas', enabled: true },
  { title: 'SUPER HOLD\'EM', key: 'superHoldem', enabled: true },
  { title: 'PLO', key: 'gameTypePlo', enabled: true },
  { title: 'Low', key: 'blindsLow', enabled: true },
  { title: 'Mid', key: 'blindsMid', enabled: true },
  { title: 'High', key: 'blindsHigh', enabled: true },
]

export const TOURNEY_FILTERS = [
  { title: 'Buy In', key: 'buyIn', enabled: true },
  { title: 'My Tourneys', key: 'categoryMyTourneys', enabled: true },
  { title: 'Featured', key: 'categoryFeatured', enabled: true },
  { title: 'Upcoming', key: 'categoryUpcoming', enabled: true },
  { title: 'Hide Satellites', key: 'categoryHideSatellites', enabled: true },
  { title: 'Started', key: 'categoryStarted', enabled: true },
  { title: 'Finished', key: 'categoryFinished', enabled: true },
]
export const buyInDropDownFilters = [
  { key: 'buyInLow', title: 'Low (<₹100)' },
  { key: 'buyInMid', title: 'Mid (₹100-₹1,000)' },
  { key: 'buyInHigh', title: 'High (>₹1,000)' },
]
