import { types } from 'mobx-state-tree'

import { withRootStore } from '../../models/extensions/with-root-store'

const buyinModalActions = (self) => ({
  setBuyInModalData: (data) => {
    self.buyInModalData = data
  },
  setAofModalData: (data) => {
    self.aofModalData = data
  },
})

export const BuyinModalModel = types
  .model('BuyinModalStore')
  .extend(withRootStore)
  .actions(buyinModalActions)
  .volatile(() => ({
    buyInModalData: null,
    aofModalData: null
  }))
