import { ErrorHandler, TableConnector } from '@services'
import _ from 'lodash'
import { CARD_SUITS } from '@constants'

function getCardRank(this: TableConnector, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else if (rank === '14') return 'A'
  else {
    ErrorHandler.log(`Not found rank in WinnerResponse: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(this: TableConnector, suit: string) {
  if (suit === CARD_SUITS.HEART) return 'H'
  else if (suit === CARD_SUITS.SPADE) return 'S'
  else if (suit === CARD_SUITS.CLUB) return 'C'
  else if (suit === CARD_SUITS.DIAMOND) return 'D'
  else {
    ErrorHandler.log(`Not found suit in WinnerResponse: ${JSON.stringify({ suit })}`)
    return null
  }
}

function getFormattedCards(this: TableConnector, cards: any) {
  const result = []

  if (cards) {
    _.uniq(cards.split('~').toString().split('|')).toString().split(',').forEach(item => {

      if (item) {

        item = this.parseString(item)

        if (item === 'card_back') {
          result.push('CB')
        } else if (item === '0' || item === '1' || item === 'null' || item === 'undefined') {
          // Do nothing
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

function formatHandRank(this: TableConnector, handRank: string) {
  return handRank?.split("_").join(" ")
}

function getUserInfo(this: TableConnector, playerId: number, winnerInfo: any) {
  const userInfo: { userId: number, profit: number, tempBetBalance: number, playersCards: string, tableIndex: string|number, isWinTheButton: boolean }[] = winnerInfo.otherDetails || { }
  for (const user in userInfo) {
    if (playerId === this.parseInt(userInfo[user].userId)) {
      return {
        seatId: this.parseInt(userInfo[user].tableIndex),
        balance: this.parseFloat(userInfo[user].tempBetBalance),
        userCards: getFormattedCards.call(this, this.parseString(userInfo[user].playersCards)),
        winnerProfit: this.parseFloat(userInfo[user].profit) > 0 ? this.parseFloat(userInfo[user].profit) : 0,
        isWinTheButton: this.parseInt(playerId) === this.parseInt(winnerInfo.winTheButtonUserId),
      }
    }
  }

  return { }
}

function getAutoMuckCards(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  const winningUserIds = _.uniq(this.parseString(source.userId)?.split('|') || [])

  const userInfo: { userId: number, autoMuck: number, playersCards: string, tableIndex: string | number }[] = source.otherDetails || { }

  for (const user in userInfo) {
    if (this.parseInt(userInfo[user].autoMuck) === 0 && winningUserIds?.indexOf(this.parseString(userInfo[user].userId)) === -1) { // Confirm this.
      result.push({
        seatId: this.parseInt(userInfo[user].tableIndex),
        cards: getFormattedCards.call(this, this.parseString(userInfo[user].playersCards))
      })
    }
  }

  return result
}

function getSeatId(this: TableConnector, userId: number, response: any) {
  const source = response.classObj

  const userInfo: { userId: string, tableIndex: string|number }[] = source.otherDetails || { }

  for (const user in userInfo) {
    if (userId === this.parseInt(userInfo[user].userId)) {
      return this.parseInt(userInfo[user].tableIndex)
    }
  }

  return null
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
  const result = []

  const autoMuckCards = getAutoMuckCards.call(this, response)
  const showCards = getUserShowCards.call(this, response)

  winnerInfo.forEach(winner => {
    if (!showCards.find(cardsInfo => cardsInfo.seatId === winner.seatId)) { // This way we are ensuring that we do not push duplicates from showCardDetails and otherDetails
      result.push({
        seatId: winner.seatId,
        cards: winner.userCards,
      })
    }
  })

  autoMuckCards.forEach(winner => {
    if (!showCards.find(cardsInfo => cardsInfo.seatId === winner.seatId)) { // This way we are ensuring that we do not push duplicates from showCardDetails and otherDetails
      result.push({
        seatId: winner.seatId,
        cards: winner.cards,
      })
    }
  })

  result.push(...showCards)

  return result
}

function getWinnerInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { winnerInfo: [], userCards: [], timestamp: 0, betChipsInfo: [] }

  const winningUserIds = _.uniq(source.userId ? this.parseString(source.userId)?.split('|') : [])

  winningUserIds.forEach((userId) => {
    const { seatId, balance, userCards, winnerProfit, isWinTheButton } = getUserInfo.call(this, this.parseInt(userId), source)

    result.betChipsInfo.push({ seatId, balance })

    result.winnerInfo.push({
      seatId,
      balance,
      userCards,
      winnerProfit,
      isWinTheButton,
    })
  })

  result.userCards = getUserCardsInfo.call(this, result.winnerInfo, response)
  result.timestamp = source.timestamp

  return result
}

function getWinTypeInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { winTypeInfo: [], timestamp: 0 }
  const userInfo: { userId: number, profit: number, tableIndex: string|number, winType: string, winTypeRIT: string }[] = source.otherDetails || { }
  const winningUserIds = _.uniq(source.userId ? this.parseString(source.userId)?.split('|') : [])
  for (const user in userInfo) {
    if (userInfo[user].winType && winningUserIds.includes(userInfo[user].userId.toString())) {
      result.winTypeInfo.push({
        userId: this.parseInt(userInfo[user].userId),
        seatId: this.parseInt(userInfo[user].tableIndex),
        winType: formatHandRank.call(this, this.parseString(userInfo[user].winType)),
        winTypeRIT: source.runItTwice ? formatHandRank.call(this, this.parseString(userInfo[user].winTypeRIT)) : ""
      })
    }
  }
  result.timestamp = source.timestamp
  return result
}

function getMuckInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  const userInfo = source.otherDetails || { }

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

function getUserSeatInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { seats: [], timestamp: 0 }

  if (source.otherDetails) {

    const userInfo: any = Object.values(source.otherDetails)
    for (const user of userInfo) {
      const seatId = parseInt(user.tableIndex)
      const balance = parseFloat(user.tempBetBalance)
      result.seats.push({ seatId, balance })
    }
  }

  result.timestamp = source.timestamp
  return result
}

function getTotalPotInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gameTotalPotAmount: 0, timestamp: 0 }

  result.gameTotalPotAmount = this.parseFloat(source.potAmount)
  result.timestamp = source.timestamp

  return result
}

function processWinnerDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const gameState: any = { }
  const collectChips: any = { }
  const stopSpinner: any = { }
  const hideState: any = { }

  const winnerInfo = getWinnerInfo.call(this, response)
  const winTypeInfo = getWinTypeInfo.call(this, response)
  const muckInfo = getMuckInfo.call(this, response)
  const userSeats = getUserSeatInfo.call(this, response)
  const totalPot = getTotalPotInfo.call(this, response)

  gameState.currentBetAmount = 0
  gameState.timestamp = null
  gameState.isHandFinished = true

  hideState.gameHandId = this.parseInt(source.playGroupId)
  hideState.timestamp = null

  collectChips.timestamp = source.timestamp
  stopSpinner.timestamp = source.timestamp

  // Data event
  this.gameState.updateGameState('table-update-seat', userSeats)
  this.gameState.setState(gameState)

  // Animation events
  this.fireAnimationEvent('table-player-action-hide', hideState)
  this.fireAnimationEvent('table-player-advance-action-hide', hideState)

  this.fireAnimationEvent('table-spinner-timing-hide', collectChips)
  this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)

  this.fireAnimationEvent('table-deal-cards-open-cards', winnerInfo)
  this.fireAnimationEvent('table-player-balance', winnerInfo)
  this.fireAnimationEvent('table-move-chips-win-chips', winnerInfo)
  this.fireAnimationEvent('table-win-type-show', winTypeInfo)
  this.fireAnimationEvent('table-winner-show', winnerInfo)
  this.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)

  muckInfo.forEach(muckData => {
    this.fireAnimationEvent('table-player-status', muckData)
  })

  this.fireAnimationEvent('table-player-tab-timer-hide', hideState)

  // this event will be used show new feature (hand replayer) animation on game table
  if (this.gameState.userSeated) {
    this.fireAnimationEvent('table-user-hand-played', {})
  }

}

export default {
  responseHandlers: [{
    triggerAction: 'WinnerResponse',
    processMethod: processWinnerDetails
  }]
}
