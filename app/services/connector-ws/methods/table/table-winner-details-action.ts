import { TableConnector } from '@services'
import { config } from '@config'
import { union } from 'lodash'

function getCardRank(this: TableConnector, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else return 'A'
}

function getCardSuit(this: TableConnector, suit: string) {
  if (suit === 'heart') return 'H'
  else if (suit === 'spade') return 'S'
  else if (suit === 'club') return 'C'
  else return 'D'
}

function getFormattedCards(this: TableConnector, cards: any) {
  const result = []

  if (cards) {
    cards.split('~').toString().split(',').forEach(item => {

      item = this.parseString(item)

      if (item) {

        if (item === 'card_back') {
          result.push('CB')
        } else if (item === '0' || item === '1') {
        } else {
          const cardsSplitted = item.split('_')
          const cardSuit = getCardSuit.call(this, this.parseString(cardsSplitted[0]))
          const cardRank = this.parseInt(cardsSplitted[1]) > 10
            ? getCardRank.call(this, this.parseString(cardsSplitted[1]))
            : this.parseString(cardsSplitted[1])
          result.push(cardRank + cardSuit)
        }

      }
    })
  }

  return result
}

function getWinType(this: TableConnector, response: any) {
  const source = response.classObj

  const result: any = { }

  const winType = this.parseString(source.winTypeRit) || this.parseString(source.winType)

  const winningHandData = winType.split('|')[0].split("_").join(" ")

  if (winningHandData) {
    result.winningHand = winningHandData.charAt(0).toUpperCase() + winningHandData.slice(1)
    result.isRITCardsOpen = this.parseString(source.dealerCardsRit)?.length > 0
  }

  result.timestamp = source.timestamp

  return result

}

function getWinnerProfitInfo(this: TableConnector, profit: string, nonRitProfit: string, index: number) {
  const winnerProfit = this.parseString(profit)?.split('|') || []
  const result = winnerProfit[index] ? Math.abs(this.parseFloat(winnerProfit[index])) : Math.abs(this.parseFloat(winnerProfit[0]))

  return result

}

function _getWinnerProfitInfo(this: TableConnector, profit: string, nonRitProfit: string, index: number) {
  const nonRitResult = profit ? profit.split('|') : []
  const ritResult = nonRitProfit ? nonRitProfit.split('|') : []
  const resultsUnion = union(nonRitResult, ritResult)
  const result = resultsUnion[index] ? Math.abs(this.parseFloat(resultsUnion[index])) : Math.abs(this.parseFloat(resultsUnion[0]))

  return result
}

function getWinnerAmountInfo(this: TableConnector, amount: string, ritAmount: string, index: number) {
  const winnerAmount = this.parseString(amount)?.split('|') || []
  const result = winnerAmount[index] ? this.parseFloat(winnerAmount[index]) : this.parseFloat(winnerAmount[0])

  return result
}

function _getWinnerAmountInfo(this: TableConnector, amount: string, ritAmount: string, index: number) {
  const nonRitResult = amount ? amount.split('|') : []
  const ritResult = ritAmount ? ritAmount.split('|') : []
  const resultsUnion = union(nonRitResult, ritResult)
  const result = resultsUnion[index] ? this.parseFloat(resultsUnion[index]) : this.parseFloat(resultsUnion[0])

  return result
}

function getUserInfo(this: TableConnector, playerId: number, winnerInfo: any) {
  const isRITWinner = this.parseBool(winnerInfo.runItTwice)
  let userInfo = []

  if (isRITWinner) {
    userInfo = Object.values(winnerInfo.otherDetailsRit || { })
  } else {
    userInfo = Object.values(winnerInfo.otherDetails || { })
  }

  for (const user of userInfo) {
    if (playerId === this.parseInt(user.userId)) {
      return {
        seatId: this.parseInt(user.tableIndex),
        balance: this.parseFloat(user.tempBetBalance),
        userCards: getFormattedCards.call(this, this.parseString(user.playersCards))
      }
    }
  }

  return { }
}

function _getUserInfo(this: TableConnector, playerId: number, winnerInfo: any) {
  if (winnerInfo.otherDetails || winnerInfo.otherDetailsRit) {
    const userInfo: any = [...Object.values(winnerInfo.otherDetails) || [], ...Object.values(winnerInfo.otherDetailsRit) || []]

    for (const user of userInfo) {
      if (playerId === this.parseInt(user.userId)) {
        return {
          seatId: this.parseInt(user.tableIndex),
          balance: this.parseFloat(user.tempBetBalance),
          userCards: getFormattedCards.call(this, this.parseString(user.playersCards))
        }
      }
    }

    return { }
  }

  return { }
}

function getAutoMuckCards(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  const isRITWinner = this.parseBool(source.runItTwice)

  let winningUserIds = []
  let userInfo = []

  if (isRITWinner) {
    winningUserIds = this.parseString(source.userIdRit)?.split('|') || []
    userInfo = Object.values(source.otherDetailsRit || { })
  } else {
    winningUserIds = this.parseString(source.userId)?.split('|') || []
    userInfo = Object.values(source.otherDetails || { })
  }

  for (const user of userInfo) {
    if (this.parseInt(user.autoMuck) === 0 && winningUserIds?.indexOf(this.parseString(user.userId)) === -1) {
      result.push({
        seatId: this.parseInt(user.tableIndex),
        cards: getFormattedCards.call(this, this.parseString(user.playersCards))
      })
    }
  }

  return result
}

function _getWinningUserIds(this: TableConnector, userId: string, userIdRit: string) {
  const nonRitUserId = userId ? userId.split('|') : []
  const ritUserId = userIdRit ? userIdRit.split('|') : []
  const result = union(nonRitUserId, ritUserId)

  return result
}

function _getAutoMuckCards(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  const winningUserIds = _getWinningUserIds.call(this, this.parseString(source.userId), this.parseString(source.userIdRit))
  const userInfo: any = union(Object.values(source.otherDetails) || [], Object.values(source.otherDetailsRit) || [])

  for (const user of userInfo) {
    if (this.parseInt(user.autoMuck) === 0 && winningUserIds.indexOf(this.parseString(user.userId)) === -1) {
      result.push({
        seatId: this.parseInt(user.tableIndex),
        cards: getFormattedCards.call(this, this.parseString(user.playersCards))
      })
    }
  }

  return result
}

function getSeatId(this: TableConnector, userId: number, response: any) {
  const source = response.classObj

  const isRITWinner = this.parseBool(source.runItTwice)

  const userInfo: any = isRITWinner ? Object.values(source.otherDetailsRit || { }) : Object.values(source.otherDetails || { })

  for (const user of userInfo) {
    if (userId === this.parseInt(user.userId)) {
      return { seatId: this.parseInt(user.tableIndex) }
    }
  }

  return null
}

function _getSeatId(this: TableConnector, userId: number, response: any) {
  const source = response.classObj

  if (source.otherDetails || source.otherDetailsRit) {
    const userInfo: any = union(Object.values(source.otherDetails) || [], Object.values(source.otherDetailsRit) || [])

    for (const user of userInfo) {
      if (userId === this.parseInt(user.userId)) {
        return { seatId: this.parseInt(user.tableIndex) }
      }
    }

    return -1
  }

  return -1
}

function getUserShowCards(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  const isProdEnv = config.AUTH_ENV === 'prod'

  if (source.showCardDetails) {
    return Object.entries(source.showCardDetails).map(user => ({
      seatId: isProdEnv ? _getSeatId.call(this, this.parseInt(user[0]), response) : getSeatId.call(this, this.parseInt(user[0]), response),
      cards: getFormattedCards.call(this, this.parseString(user[1]))
    }))
  }

  return result
}

function getUserCardsInfo(this: TableConnector, winnerInfo: any[], response: any) {
  const source = response.classObj
  const result = []

  const isProdEnv = config.AUTH_ENV === 'prod'

  const autoMuckCards = isProdEnv ? _getAutoMuckCards.call(this, response) : getAutoMuckCards.call(this, response)
  const showCards = getUserShowCards.call(this, response)

  winnerInfo.forEach(winner => {
    result.push({
      seatId: this.parseInt(winner.seatId),
      cards: winner.userCards
    })
  })

  result.push(...autoMuckCards)
  result.push(...showCards)

  return result
}

function getWinnerInfo(this: TableConnector, response: any) {
  const source = response.classObj

  const result = { winnerInfo: [], userCards: [], timestamp: 0, betChipsInfo: [], isRITWinner: false }

  const isRITWinner = this.parseBool(source.runItTwice)

  if (isRITWinner) {
    const winningUserIds = this.parseString(source.userIdRit)?.split('|') || []

    winningUserIds.forEach((userId, index) => {
      const { seatId, balance, userCards } = getUserInfo.call(this, this.parseInt(userId), source)
      const winnerHand = getWinType.call(this, response)

      const winnerProfit = getWinnerProfitInfo.call(this, this.parseString(source.gameProfitRit), index)
      const winnerAmount = getWinnerAmountInfo.call(this, this.parseString(source.winAmountNoRakeRit), index)

      const bestHandCards = getFormattedCards.call(this, this.parseString(source.dealerWinCardsRit))
      const winCards = getFormattedCards.call(this, this.parseString(source.dealerCardsRit))

      result.betChipsInfo.push({ seatId, balance })
      result.winnerInfo.push({ seatId, winnerProfit, winnerAmount, balance, userCards, bestHandCards, winCards, winnerHand })
    })

  } else {

    const winningUserIds = this.parseString(source.userId)?.split('|') || []

    winningUserIds.forEach((userId, index) => {
      const { seatId, balance, userCards } = getUserInfo.call(this, this.parseInt(userId), source)
      const winnerHand = getWinType.call(this, response)
      const winnerProfit = getWinnerProfitInfo.call(this, this.parseString(source.gameProfit), index)
      const winnerAmount = getWinnerAmountInfo.call(this, this.parseString(source.winAmountNoRake), index)

      const bestHandCards = getFormattedCards.call(this, this.parseString(source.dealerWinCards))
      const winCards = getFormattedCards.call(this, this.parseString(source.dealerCards))

      result.betChipsInfo.push({ seatId, balance })
      result.winnerInfo.push({ seatId, winnerProfit, winnerAmount, balance, userCards, bestHandCards, winCards, winnerHand })
    })
  }

  const userCards = getUserCardsInfo.call(this, result.winnerInfo, response)

  result.isRITWinner = isRITWinner
  result.userCards = userCards
  result.timestamp = source.timestamp

  return result
}

function _getWinnerInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { winnerInfo: [], userCards: [], timestamp: 0, betChipsInfo: [] }

  const winningUserIds = _getWinningUserIds.call(this, this.parseString(source.userId), this.parseString(source.userIdRit))

  winningUserIds.forEach((userId, index) => {
    const { seatId, balance, userCards } = _getUserInfo.call(this, this.parseInt(userId), source)
    const winnerProfit = _getWinnerProfitInfo.call(this, this.parseString(source.gameProfit), this.parseString(source.gameProfitRit), index)
    const winnerAmount = _getWinnerAmountInfo.call(this, this.parseString(source.winAmountNoRake), this.parseString(source.winAmountNoRakeRit), index)

    const bestHandCards = getFormattedCards.call(this, this.parseString(source.dealerWinCards))
    const winCards = getFormattedCards.call(this, this.parseString(source.dealerCards))

    result.betChipsInfo.push({ seatId, balance })
    result.winnerInfo.push({ seatId, winnerProfit, winnerAmount, balance, userCards, bestHandCards, winCards })
  })

  const userCards = getUserCardsInfo.call(this, result.winnerInfo, response)

  result.userCards = userCards
  result.timestamp = source.timestamp

  return result
}

function getMuckInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  const isRITWinner = this.parseBool(source.runItTwice)

  const userInfo = isRITWinner ? (source.otherDetailsRit || { }) : (source.otherDetails || { })

  for (const user in userInfo) {
    if (this.parseInt(userInfo[user].autoMuck) === 1 && !this.parseBool(userInfo[user].isFoldedUser)) {
      result.push({
        seatId: this.parseInt(userInfo[user].tableIndex),
        status: 'muck',
        timestamp: source.timestamp
      })
    }
  }

  return result
}

function processWinnerDetails(this: TableConnector, response: any) {
  const collectChips: any = { }
  const gameState: any = { }
  const stopSpinner = { timestamp: 0 }

  const isProdEnv = config.AUTH_ENV === 'prod'

  const winnerInfo = isProdEnv ? _getWinnerInfo.call(this, response) : getWinnerInfo.call(this, response)
  const winnerHand = getWinType.call(this, response)
  const muckInfo = getMuckInfo.call(this, response)

  gameState.userTurnOptions = null
  gameState.userAdvanceTurnOptions = null
  gameState.currentBetAmount = 0
  gameState.timestamp = response.classObj.timestamp

  stopSpinner.timestamp = response.classObj.timestamp

  collectChips.timestamp = response.classObj.timestamp

  // Data events
  this.fireDataEvent('table-state-update', gameState)
  this.fireDataEvent('table-winner', winnerInfo)

  // Animation events
  this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)
  this.fireAnimationEvent('table-spinner-timing-hide', collectChips)
  this.fireAnimationEvent('table-player-badge-balance', winnerInfo)
  this.fireAnimationEvent('table-move-chips-win-chips', winnerInfo)
  this.fireAnimationEvent('table-winner-show', winnerInfo)
  this.fireAnimationEvent('table-deal-cards-open-cards', winnerInfo)
  this.fireAnimationEvent('table-open-cards-highlight', winnerInfo)
  this.fireAnimationEvent('table-deal-cards-highlight', winnerInfo)

  muckInfo.forEach(muckData => {
    this.fireAnimationEvent('table-player-badge-status', muckData)
  })

  if (winnerHand.winningHand) {
    this.fireAnimationEvent('table-winning-hand-show', winnerHand)
  }

}

export default {
  responseHandlers: [{
    triggerAction: 'WinnerResponse',
    processMethod: processWinnerDetails
  }]
}
