import { types } from 'mobx-state-tree'

const card = types.model({
  cardNo: types.string,
  expiryDate: types.string,
  name: types.string,
  paymentOptionId: types.string,
  cvv: types.string,
})

const UPI = types.model({
  paymentOptionId: types.string,
  id: types.string,
  provider: types.string,
})

const bank = types.model({
  label: types.string, // name of the bank
  value: types.string, // code of the bank
})
const NetBankingStore = types
  .model({
    bankList: types.array(bank),
    lastUsed: bank,
  })
  .actions((self) => ({
    updateBankList(bankList) {
      self.bankList = bankList
    },
    updateLastUsed(lastUsed) {
      self.lastUsed = lastUsed
    },
  }))

const CardStore = types
  .model({
    cardList: types.array(card),
  })
  .actions((self) => ({
    updateCardList(cardList) {
      self.cardList = cardList
    },
    updateCard(data, selectedCard) {
      const { cardList } = self
      cardList.forEach((card) => {
        const { cardNo } = card
        if (cardNo === selectedCard) {
          card.cvv = data
        } else {
          card.cvv = ''
        }
      })
    },
    addNewCard(card) {
      self.cardList.push(card)
    },
  }))

const UPIStore = types
  .model({
    UPIList: types.array(UPI),
  })
  .actions((self) => ({
    updateUPIList(upiList) {
      self.UPIList = upiList
    },
  }))

export { CardStore, UPIStore, NetBankingStore, card }
