import * as util from './utils'

function getWinnerBalance(res) {
  if (!res) return []

  const indices = res.tableIndex && res.tableIndex.split('|')
  const seatInfo = []

  if (indices) {
    for (const value in Object.values(res.otherDetails)) {
      if (indices.indexOf(res.otherDetails[value].tableIndex + '') !== -1) {
        seatInfo.push({
          userSeatId: Number(res.otherDetails[value].tableIndex),
          amount: res.otherDetails[value].tempBetBalance,
        })
      }
    }
  }

  return seatInfo
}

const getSeatId = (playerId, response) => {
  for (const value in response.otherDetails) {
    if (playerId === response.otherDetails[value].userId) {
      return response.otherDetails[value].tableIndex
    }
  }
  return -1
}

function getWinnerDetails(response) {
  if (!response) return {}

  const getHandRankAndInfo = (identifier) => {
    if (!response.winType) return ''
    if (response.winType.indexOf('|') === -1) return response.winType
    else {
      const split = response.winType.split('|')
      return identifier === 'handRank' ? split[0] : split[1]
    }
  }

  const getUserCards = (id, response) => {
    let res = []
    for (const key in Object.keys(response.otherDetails)) {
      if (response.otherDetails[key].userId === id) {
        res = util.splitCardsUtil(response.otherDetails[key].playersCards)
      }
    }
    return res
  }

  const getWinType = () => {
    if (!response.winType) return
    if (response.winType.indexOf('|') === -1) return response.winType
    else {
      return response.winType.split('|')[1]
    }
  }

  const getWinAmountFromPot = () => response.winAmountNoRake && response.winAmountNoRake.split('|')
  const getUserBalance = seatId => {
    if (response.otherDetails) {
      const userDetails: any = Object.values(response.otherDetails)
      for (let i = 0; i < userDetails.length; i++) {
        if (userDetails[i].tableIndex === Number(seatId)) {
          return userDetails[i].tempBetBalance
        }
      }
    }
  }

  const getActualWinAmount = () => response.gameProfit && response.gameProfit.split('|')
  const winnerDataList = []
  const winnerList = []
  const winningUserId = response.userId.split('|')
  winningUserId.map((id, index) => {
    const profit = getActualWinAmount()[index] ? getActualWinAmount()[index] : getActualWinAmount()[0]
    const seatId = getSeatId(Number(id), response)
    winnerList.push({
      seatId: userSeatId,
      balance: getUserBalance(seatId),
      userBestHand: {
        userCards: getUserCards(Number(id), response),
        tableCards: response.dealerWinCards ? util.getBestHandOrTableCards(response, 'tableCards') : null,
        bestHandCards: response.dealerCards ? util.getBestHandOrTableCards(response, 'bestHandCards') : null,
        handRank: getHandRankAndInfo('handRank'),
        handInfo: getHandRankAndInfo('handInfo'),
      },
      index: 1,
      winAmountFromPot: getWinAmountFromPot()[index],
      actualWinAmount: Math.round((Number(Math.abs(profit)) + Number.EPSILON) * 100) / 100,
    })
  })
  winnerDataList.push({
    potId: 0,
    potAmount: response.potAmount,
    potAmountAfterRake: response.winAmount,
    winnerDetails: {
      winnerList: winnerList,
      kickerCards: [],
      winnersHandInfo: getWinType(),
    },
  })

  const winnerInformation = []
  winnerDataList.forEach(potWinnerDetails => {
    potWinnerDetails.winnerDetails.winnerList.forEach(user => {
      winnerInformation.push({
        userSeatId: user.seatId,
        profit: user.actualWinAmount,
        winAmount: user.winAmountFromPot,
        balance: user.balance,
        winnerHandInfo: potWinnerDetails.winnerDetails.winnersHandInfo,
        userCards: user.userBestHand.userCards && user.userBestHand.userCards,
        bestHandCards: user.userBestHand.bestHandCards && user.userBestHand.bestHandCards,
        winCards: user.userBestHand.tableCards && user.userBestHand.tableCards,
      })
    })
  })

  return { rit: response.runItTwice, winnerInfo: winnerInformation }
}

function getAutoMuckCards(response) {
  if (!response) return { userCards: [] }
  const winningUserIds = response.userId ? response.userId.split('|') : -1
  const userCards = []
  for (const key in Object.keys(response.otherDetails)) {
    let res = []
    if (
      response.otherDetails[key].autoMuck === 0 &&
      winningUserIds.indexOf(response.otherDetails[key].userId + '') === -1
    ) {
      res = util.splitCardsUtil(response.otherDetails[key].playersCards)
      userCards.push({
        userSeatId: response.otherDetails[key].tableIndex,
        userCards: res,
      })
    }
  }

  return { userCards }
}

const getUserShowCards = (response) => {
  if (!response.showCardDetails) return null

  return Object.entries(response.showCardDetails).map(user => {
    return { cards: util.splitCardsUtil(user[1]), userSeatId: getSeatId(Number(user[0]), response) }
  })
}

const getOpenCards = (response) => {
  const cards = []
  const { userCards } = getAutoMuckCards(response)
  const { winnerInfo } = getWinnerDetails(response)
  const showCards = getUserShowCards(response)

  winnerInfo.forEach(info => {
    cards.push({
      userSeatId: info.seatId,
      userCards: info.userCards,
      winCards: info.winCards,
    })
  })

  userCards.forEach(info => {
    cards.push({
      userSeatId: info.seatId,
      userCards: info.userCards,
      winCards: [],
    })
  })

  showCards &&
    showCards.forEach(info => {
      cards.push({
        userSeatId: info.userSeatId,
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
