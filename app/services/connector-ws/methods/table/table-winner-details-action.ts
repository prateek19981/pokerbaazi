import { TableConnector } from '@services'
import { Sentry } from '../../../sentry'
import _ from 'lodash'
import { Device } from '@baazi-games/rn-utils-device'

const getRandomInt = (min, max) => {
  min = Math.ceil(min)
  max = Math.floor(max)
  return Math.floor(Math.random() * (max - min + 1)) + min
}

const handRanksDummy = [
  "HIGH CARD",
  "ONE PAIR",
  "TWO PAIR",
  "THREE OF A KIND",
  "STRAIGHT",
  "FLUSH",
  "FULL HOUSE",
  "FOUR OF A KIND",
  "STRAIGHT FLUSH",
  "ROYAL FLUSH",
]

function getDummyWinType() {
  return Device.isProd ? handRanksDummy[getRandomInt(0, 10)] : ""
}

function getCardRank(this: TableConnector, rank: string) {
  if (rank === '11') return 'J'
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

function getUserInfo(this: TableConnector, playerId: number, winnerInfo: any) {
  const userInfo: { userId: number, profit: number, tempBetBalance: number, playersCards: string, tableIndex: string|number, isWinTheButton: boolean, winType: string, winTypeRIT: string }[] = winnerInfo.otherDetails || { }
  for (const user in userInfo) {
    if (playerId === this.parseInt(userInfo[user].userId)) {
      return {
        seatId: this.parseInt(userInfo[user].tableIndex),
        balance: this.parseFloat(userInfo[user].tempBetBalance),
        userCards: getFormattedCards.call(this, this.parseString(userInfo[user].playersCards)),
        winnerProfit: this.parseFloat(userInfo[user].profit) > 0 ? this.parseFloat(userInfo[user].profit) : 0,
        isWinTheButton: this.parseInt(playerId) === this.parseInt(winnerInfo.winTheButtonUserId),
        winType: this.parseString(userInfo[user].winType) || handRanksDummy[getRandomInt(0, 10)],
        winTypeRIT: winnerInfo.runItTwice ? this.parseString(userInfo[user].winTypeRIT) || handRanksDummy[getRandomInt(0, 10)] : ""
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
    const { seatId, balance, userCards, winnerProfit, isWinTheButton, winType, winTypeRIT } = getUserInfo.call(this, this.parseInt(userId), source)

    result.betChipsInfo.push({ seatId, balance })

    result.winnerInfo.push({
      seatId,
      balance,
      userCards,
      winnerProfit,
      isWinTheButton,
      winType,
      winTypeRIT
    })
  })

  result.userCards = getUserCardsInfo.call(this, result.winnerInfo, response)
  result.timestamp = source.timestamp

  return result
}

function getWinTypeInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { winTypeInfo: [], timestamp: 0 }
  const winningUserIds = _.uniq(source.userId ? this.parseString(source.userId)?.split('|') : [])
  const userInfo: { userId: number, profit: number, tableIndex: string|number, winType: string, winTypeRIT: string }[] = source.otherDetails || { }
  for (const user in userInfo) {
    if (
      userInfo[user].winType ||
      (Device.isProd && source.dealerCards?.split(",")?.length >= 5 && winningUserIds.includes(this.parseString(userInfo[user].userId)))
    ) {
      result.winTypeInfo.push({
        userId: this.parseInt(userInfo[user].userId),
        seatId: this.parseInt(userInfo[user].tableIndex),
        winType: this.parseString(userInfo[user].winType) || getDummyWinType(),
        winTypeRIT: source.runItTwice ? this.parseString(userInfo[user].winTypeRIT) || getDummyWinType() : ""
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

  gameState.currentBetAmount = 0
  gameState.timestamp = null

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
