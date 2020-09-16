import * as util from '../../utils/util-functions'

function winnerBalanceHandler(res) {
  if (!res) {
    return []
  }
  const indices = res.tableIndex && res.tableIndex.split('|')
  const seatInfo = []
  if (indices) {
    for (const value in Object.values(res.otherDetails)) {
      if (indices.indexOf(res.otherDetails[value].tableIndex + '') !== -1) {
        seatInfo.push({
          seatId: Number(res.otherDetails[value].tableIndex),
          amount: res.otherDetails[value].tempBetBalance,
        })
      }
    }
  }
  return seatInfo
}

function winnerResponseHandler(response) {
  if (!response) {
    return {
      rit: null,
      winnerInfo: [],
    }
  }

  const getHandRankAndInfo = identifier => {
    if (!response.winType) return ''
    if (response.winType.indexOf('|') === -1) return response.winType
    else {
      const split = response.winType.split('|')
      return identifier === 'handRank' ? split[0] : split[1]
    }
  }

  const getSeatId = playerId => {
    for (const value in Object.values(response.otherDetails)) {
      if (playerId === response.otherDetails[value].userId) {
        return response.otherDetails[value].tableIndex
      }
    }
    return -1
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
    const seatId = getSeatId(Number(id))
    winnerList.push({
      seatId,
      balance: getUserBalance(seatId),
      userBestHand: {
        userCards: getUserCards(Number(id), response),
        tableCards: response.dealerWinCards ? util.getBestHandOrTableCards('tableCards', response) : null,
        bestHandCards: response.dealerCards ? util.getBestHandOrTableCards('bestHandCards', response) : null,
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
        seatId: user.seatId,
        profit: user.actualWinAmount,
        winAmount: user.winAmountFromPot,
        balance: user.balance,
        winnerHandInfo: potWinnerDetails.winnerDetails.winnersHandInfo,
        userCards: user.userBestHand.userCards && user.userBestHand.userCards,
        bestHandCards: user.userBestHand.bestHandCards && user.userBestHand.bestHandCards,
      })
    })
  })

  return { rit: response.runItTwice, winnerInfo: winnerInformation }
}

function autoMuckCards(response) {
  if (!response) return []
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
        seatId: response.otherDetails[key].tableIndex,
        cards: res,
      })
    }
  }
  return userCards
}
const openCards = response => {
  const cards = []
  const userCards = autoMuckCards(response)
  const { winnerInfo } = winnerResponseHandler(response)

  winnerInfo.forEach(info => {
    cards.push({
      seatId: info.seatId,
      userCards: info.userCards,
      bestHandCards: info.bestHandCards,
    })
  })

  userCards.forEach(info => {
    cards.push({
      seatId: info.seatId,
      userCards: info.cards,
      bestHandCards: [],
    })
  })

  return { cards }
}

export default {
  triggerAction: 'WinnerResponse',
  responseHandlers: [
    {
      processMethod: null,
      mobxEventName: 'collectTableChips',
    },
    {
      processMethod: winnerBalanceHandler,
      mobxEventName: 'winnerBalance',
    },
    {
      processMethod: winnerResponseHandler,
      mobxEventName: 'winnerInfo',
    },
    {
      processMethod: autoMuckCards,
      mobxEventName: 'autoMuckCards',
    },
    {
      processMethod: openCards,
      mobxEventName: 'openCards',
    },
  ],
}
