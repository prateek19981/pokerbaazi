import { TableConnector } from '@services'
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

      if (item === 'card_back') {
        result.push('CB')
      } else if (item === '0' || item === '1') {
      } else {
        const cardsSplitted = item.split('_')
        const cardSuit = getCardSuit.call(this, this.parseString(cardsSplitted[0]))
        const cardRank = this.parseInt(cardsSplitted[1]) > 10 ? getCardRank.call(this, this.parseString(cardsSplitted[1])) : this.parseString(cardsSplitted[1])
        result.push(cardRank + cardSuit)
      }
    })
  }

  return result
}

function getWinType(this: TableConnector, winningType: any) {
  const winType = this.parseString(winningType.winTypeRit) || this.parseString(winningType.winType)
  const result = winType.split('|')[0].split("_").join(" ").toUpperCase()

  return result
}

function getWinnerProfitInfo(this: TableConnector, profit: string, nonRitProfit: string, index: number) {
  const nonRitResult = profit ? profit.split('|') : []
  const ritResult = nonRitProfit ? nonRitProfit.split('|') : []
  const resultsUnion = union(nonRitResult, ritResult)
  const result = resultsUnion[index] ? Math.abs(this.parseFloat(resultsUnion[index])) : Math.abs(this.parseFloat(resultsUnion[0]))

  return result
}

function getWinnerAmountInfo(this: TableConnector, amount: string, ritAmount: string, index: number) {
  const nonRitResult = amount ? amount.split('|') : []
  const ritResult = ritAmount ? ritAmount.split('|') : []
  const resultsUnion = union(nonRitResult, ritResult)
  const result = resultsUnion[index] ? this.parseFloat(resultsUnion[index]) : this.parseFloat(resultsUnion[0])

  return result
}

function getWinningUserIds(this: TableConnector, userId: string, userIdRit: string) {
  const nonRitUserId = userId ? userId.split('|') : []
  const ritUserId = userIdRit ? userIdRit.split('|') : []
  const result = union(nonRitUserId, ritUserId)

  return result
}

function getUserInfo(this: TableConnector, playerId: number, winnerInfo: any) {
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

  const winningUserIds = getWinningUserIds.call(this, this.parseString(source.userId), this.parseString(source.userIdRit))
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

  if (source.showCardDetails) {
    return Object.entries(source.showCardDetails).map(user => ({
      seatId: getSeatId.call(this, this.parseInt(user[0]), response),
      cards: getFormattedCards.call(this, this.parseString(user[1]))
    }))
  }

  return result
}

function getUserCardsInfo(this: TableConnector, winnerInfo: any[], response: any) {
  const source = response.classObj
  const result = []

  const autoMuckCards = getAutoMuckCards.call(this, response)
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
  const result = { winnerInfo: [], userCards: [], timestamp: 0, userChipsInfo: [] }

  const winningUserIds = getWinningUserIds.call(this, this.parseString(source.userId), this.parseString(source.userIdRit))

  winningUserIds.forEach((userId, index) => {
    const { seatId, balance, userCards } = getUserInfo.call(this, this.parseInt(userId), source)
    const winnerHand = getWinType.call(this, source)
    const winnerProfit = getWinnerProfitInfo.call(this, this.parseString(source.gameProfit), this.parseString(source.gameProfitRit), index)
    const winnerAmount = getWinnerAmountInfo.call(this, this.parseString(source.winAmountNoRake), this.parseString(source.winAmountNoRakeRit), index)

    const bestHandCards = getFormattedCards.call(this, this.parseString(source.dealerWinCards))
    const winCards = getFormattedCards.call(this, this.parseString(source.dealerCards))

    result.userChipsInfo.push({ seatId, balance })
    result.winnerInfo.push({ seatId, winnerProfit, winnerAmount, balance, userCards, bestHandCards, winCards, winnerHand })
  })

  const userCards = getUserCardsInfo.call(this, result.winnerInfo, response)

  result.userCards = userCards
  result.timestamp = source.timestamp

  return result
}

function processWinnerDetails(this: TableConnector, response: any) {
  const collectChips: any = { }
  const gameState: any = { }
  const stopSpinner = { timestamp: 0 }

  const winnerInfo = getWinnerInfo.call(this, response)

  gameState.userTurnOptions = null
  gameState.userAdvanceTurnOptions = null
  gameState.currentBetAmount = 0
  // gameState.userState = '' // FIXME: Test do we need this here
  gameState.timestamp = response.classObj.timestamp

  stopSpinner.timestamp = response.classObj.timestamp

  collectChips.timestamp = response.classObj.timestamp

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
}

export default {
  responseHandlers: [{
    triggerAction: 'WinnerResponse',
    processMethod: processWinnerDetails
  }]
}
