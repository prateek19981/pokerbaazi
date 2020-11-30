import { types } from 'mobx-state-tree'

const PromoCardDetails = types.model('PromoCardDetails', {
  key: types.string,
  value: types.string,
})

const PromoCard = types
  .model('PromoCard', {
    code: types.string,
    coinCriteria: types.number,
    couponTag: types.string,
    description: types.string,
    expireOn: types.string,
    id: types.string,
    isApplied: types.boolean,
    isExpired: types.boolean,
    isFeatured: types.boolean,
    minDeposit: types.number,
    tournamentName: types.string,
  })
  .actions((self) => {
    const updateAppliedStatus = (status) => {
      self.isApplied = status
    }

    return { updateAppliedStatus }
  })

export { PromoCard, PromoCardDetails }
