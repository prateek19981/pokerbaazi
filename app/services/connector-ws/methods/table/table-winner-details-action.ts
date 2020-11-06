import * as util from './utils'
import { TableConnector } from '@services'

function getWinnerBalance(this: TableConnector, res) {
  if (!res) return []

  const indices = res.tableIndex && res.tableIndex.split('|')
  const seatInfo = []

  if (indices) {
    const winnerInfo: any = Object.values(res.otherDetails)
    for (const winner of winnerInfo) {
      if (indices.indexOf(this.parseString(winner.tableIndex)) !== -1) {
        seatInfo.push({
          seatId: this.parseInt(winner.tableIndex),
          amount: this.parseFloat(winner.tempBetBalance),
        })
      }
    }
  }

  return seatInfo
}

function getSeatId(this: TableConnector, playerId, response) {

  const userInfo: any = response.otherDetails
  for (const user of userInfo) {
    if (playerId === this.parseInt(userInfo.userId)) {
      return this.parseInt(userInfo.tableIndex)
    }
  }
  return -1
}

function getWinnerDetails(this: TableConnector, response) {
  if (!response) return {}

  const getHandRankAndInfo = (identifier) => {
    if (!response.winType) return ''
    if (response.winType.indexOf('|') === -1) return response.winType
    else {
      const split = response.winType.split('|')
      return identifier === 'handRank' ? split[0] : split[1]
    }
  }

  function getUserCards(this: TableConnector, userId, response) {
    let res = []
    const userCards: any = Object.keys(response.otherDetails)
    for (const card of userCards) {
      if (this.parseInt(card.userId) === userId) {
        res = util.splitCardsUtil.call(this, card.playersCards)
      }
    }

    return res
  }

  function getWinType(this: TableConnector,) {
    if (!response.winType) return
    if (response.winType.indexOf('|') === -1) return response.winType
    else {
      return response.winType.split('|')[1]
    }
  }

  function getWinAmountFromPot(this: TableConnector,) { return response.winAmountNoRake && response.winAmountNoRake.split('|') }

  function getUserBalance(this: TableConnector, seatId) {
    if (response.otherDetails) {
      const userDetails: any = Object.values(response.otherDetails)
      for (let i = 0; i < userDetails.length; i++) {
        if (this.parseInt(userDetails[i].tableIndex) === this.parseInt(seatId)) {
          return this.parseFloat(userDetails[i].tempBetBalance)
        }
      }
    }

    return {}
  }

  function getActualWinAmount(this: TableConnector) { return response.gameProfit && response.gameProfit.split('|') }

  const winnerDataList = []
  const winnerList = []
  const winningUserId = response.userId.split('|')
  winningUserId.map((id, index) => {
    const profit = getActualWinAmount.call(this)[index] ? getActualWinAmount.call(this)[index] : getActualWinAmount.call(this)[0]
    const seatId = getSeatId.call(this, this.parseInt(id), response)
    winnerList.push({
      seatId,
      balance: getUserBalance.call(this, seatId),
      userBestHand: {
        userCards: getUserCards.call(this, this.parseInt(id), response),
        tableCards: response.dealerWinCards ? util.getBestHandOrTableCards.call(this, response, 'tableCards') : null,
        bestHandCards: response.dealerCards ? util.getBestHandOrTableCards.call(this, response, 'bestHandCards') : null,
        handRank: getHandRankAndInfo('handRank'),
        handInfo: getHandRankAndInfo('handInfo'),
      },
      index: 1,
      winAmountFromPot: getWinAmountFromPot.call(this)[index],
      actualWinAmount: Math.round((this.parseInt(Math.abs(profit)) + Number.EPSILON) * 100) / 100,
    })
  })
  winnerDataList.push({
    potId: 0,
    potAmount: this.parseFloat(response.potAmount),
    potAmountAfterRake: this.parseFloat(response.winAmount),
    winnerDetails: {
      winnerList: winnerList,
      kickerCards: [],
      winnersHandInfo: getWinType.call(this),
    },
  })

  const winnerInformation = []
  winnerDataList.forEach(potWinnerDetails => {
    potWinnerDetails.winnerDetails.winnerList.forEach(user => {
      winnerInformation.push({
        seatId: this.parseInt(user.seatId),
        profit: this.parseFloat(user.actualWinAmount),
        winAmount: this.parseFloat(user.winAmountFromPot),
        balance: this.parseFloat(user.balance),
        winnerHandInfo: this.parseString(potWinnerDetails.winnerDetails.winnersHandInfo),
        userCards: user.userBestHand.userCards && user.userBestHand.userCards,
        bestHandCards: user.userBestHand.bestHandCards && user.userBestHand.bestHandCards,
        winCards: user.userBestHand.tableCards && user.userBestHand.tableCards,
      })
    })
  })

  return { rit: response.runItTwice, winnerInfo: winnerInformation }
}

function getAutoMuckCards(this: TableConnector, response) {
  if (!response) return { userCards: [] }
  const winningUserIds = response.userId ? response.userId.split('|') : -1
  const userCards = []
  const userInfo: any = Object.keys(response.otherDetails)
  for (const user of userInfo) {
    let res = []
    if (user.autoMuck === 0 && winningUserIds.indexOf(this.parseString(user.userId)) === -1) {
      res = util.splitCardsUtil.call(this, user.playersCards)
      userCards.push({
        seatId: this.parseInt(user.tableIndex),
        userCards: res,
      })
    }
  }

  return { userCards }
}

function getUserShowCards(this: TableConnector, response) {
  if (!response.showCardDetails) return null

  return Object.entries(response.showCardDetails).map(user => {
    return { cards: util.splitCardsUtil.call(this, user[1]), seatId: getSeatId.call(this, this.parseInt(user[0]), response) }
  })
}

function getOpenCards(this: TableConnector, response) {
  const cards = []
  const { userCards } = getAutoMuckCards.call(this, response)
  const { winnerInfo } = getWinnerDetails.call(this, response)
  const showCards = getUserShowCards.call(this, response)

  winnerInfo.forEach(info => {
    cards.push({
      seatId: this.parseInt(info.seatId),
      userCards: info.userCards,
      winCards: info.winCards,
    })
  })

  userCards.forEach(info => {
    cards.push({
      seatId: this.parseInt(info.seatId),
      userCards: info.userCards,
      winCards: [],
    })
  })

  showCards &&
    showCards.forEach(info => {
      cards.push({
        seatId: this.parseInt(info.seatId),
        userCards: info.cards,
        winCards: [],
      })
    })

  return { cards }
}

export default {
  responseHandlers: [{
    triggerAction: 'WinnerResponse',
    mobxEventName: 'collectTableChips',
    processMethod: null,
  }, {
    triggerAction: 'WinnerResponse',
    mobxEventName: 'winnerBalance',
    processMethod: getWinnerBalance,
  }, {
    triggerAction: 'WinnerResponse',
    mobxEventName: 'winnerInfo',
    processMethod: getWinnerDetails,
  }, {
    triggerAction: 'WinnerResponse',
    mobxEventName: 'autoMuckCards',
    processMethod: getAutoMuckCards,
  }, {
    triggerAction: 'WinnerResponse',
    mobxEventName: 'openCards',
    processMethod: getOpenCards,
  }]
}
