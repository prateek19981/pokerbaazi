import { types } from 'mobx-state-tree'
import { sortBy } from 'lodash'

export const card = types.model({
  cardNo: types.string,
  expiryDate: types.string,
  name: types.string,
  paymentOptionId: types.string,
  cvv: types.string,
})

// const UPI = types.model({
//   paymentOptionId: types.string,
//   id: types.string,
//   provider: types.string,
// })

const bank = types.model({
  label: types.string, // name of the bank
  value: types.string, // code of the bank
  transactionSuccessRate: types.maybeNull(types.string)
})

const upi = types.model({
  code: types.string, // name of the bank
  name: types.string, // code of the bank
})

const Wallet = types.model({
  code: types.string,
  logo: types.maybeNull(types.string),
  name: types.string,
  transactionSuccessRate: types.maybeNull(types.string)
})

export const NetBankingStore = types
  .model({
    bankList: types.array(bank),
    lastUsed: bank,
    searchedText: types.string,
    lastUpdatedTimeStamp: types.number
  }).views(self => ({
    searchedBankList() {
      if (self.searchedText) {
        return self.bankList.filter((bank) => {
          const bankName = bank.label.toLowerCase()
          return bankName.includes(self.searchedText.toLowerCase())
        })
      } else {
        return self.bankList
      }
    }
  })).actions((self) => ({
    updateBankList(bankList) {
      self.lastUpdatedTimeStamp = +new Date()
      bankList = sortBy(bankList, (bank) => (bank.label))
      self.bankList = bankList
    },
    updateLastUsed(lastUsed) {
      self.lastUsed = lastUsed
    },
    searhBank(text) {
      self.searchedText = text
    },
    clearBankSearch() {
      self.searchedText = ''
    }
  }))

export const CardStore = types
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

export const UPIStore = types.model({
  UPIList: types.array(upi),
  searchedText: types.string
}).views(self => ({
  searchedUpiList() {
    if (self.searchedText) {
      return self.UPIList.filter((upi) => {
        const bankName = upi.name.toLowerCase()
        return bankName.includes(self.searchedText.toLowerCase())
      })
    } else {
      return self.UPIList
    }
  }
})).actions((self) => ({
  updateUPIList(upiList) {
    self.UPIList = upiList
  },
  searchUpi(text) {
    self.searchedText = text
  },
  clearUpiSearch() {
    self.searchedText = ''
  }
}))

export const Wallets = types.model({
  walletsList: types.array(Wallet),
  searchedText: types.string
}).views(self => ({
  searchedWalletList() {
    if (self.searchedText) {
      return self.walletsList.filter((wallet) => {
        const bankName = wallet.name.toLowerCase()
        return bankName.includes(self.searchedText.toLowerCase())
      })
    } else {
      return self.walletsList
    }
  }
})).actions((self) => ({
  updateWalletsList(walletsList) {
    self.walletsList = walletsList
  },
  searchWallet(text) {
    self.searchedText = text
  },
  clearWalletSearch() {
    self.searchedText = ''
  }
}))

export type CardStoreType = typeof CardStore.Type;
