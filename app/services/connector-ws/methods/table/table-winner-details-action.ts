import { TableConnector } from '@services'
import { Sentry } from '../../../sentry'
import _ from 'lodash'

function getCardRank(this: TableConnector, rank: string) {
  if (this.parseInt(rank) <= 10) return rank
  else if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else if (rank === '14') return 'A'
  else {
    Sentry.log(`Not found rank in WinnerResponse: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(this: TableConnector, suit: string) {
  if (suit === 'heart') return 'H'
  else if (suit === 'spade') return 'S'
  else if (suit === 'club') return 'C'
  else if (suit === 'diamond') return 'D'
  else {
    Sentry.log(`Not found suit in WinnerResponse: ${JSON.stringify({ suit })}`)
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
        } else {
          const splitCards = item.split('_')
          const cardSuit = getCardSuit.call(this, splitCards[0])
          const cardRank = getCardRank.call(this, splitCards[1])
          result.push(cardRank + cardSuit)
        }

      }
    })
  }

  return result
}

function getUserInfo(this: TableConnector, playerId: number, winnerInfo: any) {
  const userInfo: { userId: number, profit: number, tempBetBalance: number, playersCards: string, tableIndex: string|number, isWinTheButton: boolean }[] = winnerInfo.otherDetails || { }
  for (const user in userInfo) {
    if (playerId === this.parseInt(userInfo[user].userId)) {
      return {
        seatId: this.parseInt(userInfo[user].tableIndex),
        balance: this.parseFloat(userInfo[user].tempBetBalance),
        userCards: getFormattedCards.call(this, this.parseString(userInfo[user].playersCards)),
        winnerProfit: Math.abs(this.parseFloat(userInfo[user].profit)),
        isWinTheButton: this.parseInt(playerId) === this.parseInt(winnerInfo.winTheButtonUserId)
      }
    }
  }

  return { }
}

function getAutoMuckCards(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const result = []

  const winningUserIds = _.uniq(this.parseString(source.userId)?.split('|') || [])

  const userInfo: { userId: number, autoMuck: number, playersCards: string, tableIndex: string | number }[] = source.otherDetails || { }

  for (const user in userInfo) {
    if (this.parseInt(userInfo[user].autoMuck) === 0 && winningUserIds?.indexOf(this.parseString(userInfo[user].userId)) === -1) {

      const seatId = this.parseInt(userInfo[user].tableIndex)
      const cards = userInfo[user].userId === session.USER_ID
        ? getFormattedCards.call(this, this.parseString(source.playerCards))
        : getFormattedCards.call(this, this.parseString(userInfo[user].playersCards))

      result.push({ seatId, cards })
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

function getFormattedShowCards(this: TableConnector, showCards: string) {
  if (showCards) {
    const showCardArray = showCards.split('~')
    const cardArray = showCardArray[0].split(',')
    const visibilityArray = showCardArray[1].split(',')

    return cardArray.map((card, index) => {

      const splitCards = card.split('_')

      const cardSuit = getCardSuit.call(this, splitCards[0])
      const cardRank = getCardRank.call(this, splitCards[1])

      return this.parseInt(visibilityArray[index]) ? cardRank + cardSuit : 'CB'

    })
  }
  return []
}

function getUserShowCards(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const result = []

  if (source.showCardDetails) {
    return Object.entries(source.showCardDetails).map(user => {
      const seatId = getSeatId.call(this, this.parseInt(user[0]), response)
      const cards = getFormattedShowCards.call(this, this.parseString(user[1]))
      const forcedFlip = session.USER_ID === this.parseInt(user[0])

      return { seatId, cards, forcedFlip }
    })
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
      isWinTheButton
    })

  })

  result.userCards = getUserCardsInfo.call(this, result.winnerInfo, response)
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

function processWinnerDetails(this: TableConnector, response: any) {
  const source = response.classObj

  const gameState: any = { }
  const collectChips: any = { }
  const stopSpinner: any = { }
  const hideState: any = { }

  const winnerInfo = getWinnerInfo.call(this, response)
  const muckInfo = getMuckInfo.call(this, response)

  gameState.currentBetAmount = 0
  gameState.timestamp = null

  hideState.gameHandId = this.parseInt(source.playGroupId)
  hideState.timestamp = null

  collectChips.timestamp = source.timestamp
  stopSpinner.timestamp = source.timestamp

  // Data event
  this.fireDataEvent('table-winner-state-update', gameState)

  // Animation events
  this.fireAnimationEvent('table-player-action-hide', hideState)
  this.fireAnimationEvent('table-player-advance-action-hide', hideState)

  this.fireAnimationEvent('table-spinner-timing-hide', collectChips)
  this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)

  this.fireAnimationEvent('table-deal-cards-open-cards', winnerInfo)
  this.fireAnimationEvent('table-player-balance', winnerInfo)
  this.fireAnimationEvent('table-move-chips-win-chips', winnerInfo)
  this.fireAnimationEvent('table-winner-show', winnerInfo)

  muckInfo.forEach(muckData => {
    this.fireAnimationEvent('table-player-status', muckData)
  })

  this.fireAnimationEvent('table-player-tab-timer-hide', hideState)

}

export default {
  responseHandlers: [{
    triggerAction: 'WinnerResponse',
    processMethod: processWinnerDetails
  }]
}
