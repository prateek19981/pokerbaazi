import { TableConnector } from '@services'
import { config } from '@config'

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
    cards.split('~').toString().split(',').forEach((item, index) => {

      item = this.parseString(item)

      if (item) {

        if (item === 'card_back') {
          result.push('CB')
        } else if (item === '0' || item === '1') {
        } else {
          const cardsSplitted = item.split('_')
          const cardSuit = getCardSuit.call(this, this.parseString(cardsSplitted[0]))
          const cardRank = this.parseInt(cardsSplitted[1]) > 10 ? getCardRank.call(this, this.parseString(cardsSplitted[1])) : this.parseString(cardsSplitted[1])
          const card = cardRank + cardSuit
          result.push(card)
        }

      }
    })
  }

  return result
}

function getSplitPotsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gamePots: [], isRITPot: false, timestamp: 0 }

  Object.values(source.potBetOrder || { }).forEach(pot => result.gamePots.push(this.parseFloat(pot)))
  Object.values(source.potBetOrderRit || { }).forEach(pot => result.gamePots.push(this.parseFloat(pot)))

  result.isRITPot = this.parseBool(source.runItTwice)
  result.timestamp = source.timestamp

  return result
}

function getHandStrengthInfo(this: TableConnector, response: any) {
  const source = response.classObj

  const result: any = { }

  if (this.parseBool(source.handStrength)) {
    result.handStrength = this.parseString(source.handStrength)
  }

  result.timestamp = source.timestamp

  return result
}

function getUsersBalanceInfo(this: TableConnector, response: any) {
  const source = response.classObj

  const userInfo = { betChipsInfo: [], timestamp: 0 }

  if (Object.keys(source.userBalance).length) {

    for (const seatId in source.userBalance) {
      if (source.userBalance[seatId] > 0) {
        userInfo.betChipsInfo.push({ seatId: this.parseInt(seatId), balance: this.parseFloat(source.userBalance[seatId]) })
      }
    }

  }

  userInfo.timestamp = source.timestamp

  return userInfo
}

function getModifiedTableCards(this: TableConnector, roundName: string, tableCards: string) {
  let modifiedTableCards = ''

  if (roundName === 'FLOP') {

    tableCards.split(',').forEach((card, index) => {
      if (index === 0 || index === 1 || index === 2) modifiedTableCards = modifiedTableCards + card + ','
      else if (index === 2) modifiedTableCards = modifiedTableCards + card

    })

  } else if (roundName === 'TURN') {

    tableCards.split(',').forEach((card, index) => {
      if (index === 3) modifiedTableCards += card
    })

  } else {

    tableCards.split(',').forEach((card, index) => {
      if (index === 4) modifiedTableCards += card
    })

  }

  return modifiedTableCards
}

function getOpenCardsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { openCards: [], isRITRound: false, roundName: null, timestamp: 0 }

  const isRITRound = this.parseBool(source.runItTwice)
  const roundName = this.parseString(source.roundName)

  if (isRITRound) {
    const modifiedTableCardsRit = getModifiedTableCards.call(this, roundName, this.parseString(source.dealerCardsRit || ''))

    // console.log('modifiedTableCardsRit', JSON.stringify(modifiedTableCardsRit))

    result.openCards = getFormattedCards.call(this, this.parseString(modifiedTableCardsRit))

  } else {

    const modifiedTableCards = getModifiedTableCards.call(this, roundName, this.parseString(source.dealerCards || ''))

    // console.log('modifiedTableCards', JSON.stringify(modifiedTableCards))

    result.openCards = getFormattedCards.call(this, this.parseString(modifiedTableCards))

  }

  result.isRITRound = isRITRound
  result.roundName = roundName
  result.timestamp = source.timestamp

  console.log('Event: table-open-cards-open ', JSON.stringify(result))

  return result
}

function _getOpenCardsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { openCards: { }, timestamp: 0 }

  if (source.dealerCards || source.dealerCardsRit) {
    const dealerCards = this.parseString(source.dealerCards || '')
    const dealerCardsRit = this.parseString(source.dealerCardsRit || '')
    const cards = getFormattedCards.call(this, this.parseString(dealerCards))
    const cardsRit = dealerCardsRit ? getFormattedCards.call(this, this.parseString(dealerCardsRit)) : []
    result.openCards = cards.length === 5
      ? cards.concat(cardsRit.map(card => cards.includes(card) ? null : card))
      : cards
  }

  result.timestamp = source.timestamp

  return result
}

function processRoundDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const gameState: any = { }
  const collectChips: any = { }

  const isProdEnv = config.AUTH_ENV === 'prod'

  const handStrengthInfo = getHandStrengthInfo.call(this, response)
  const gamePots = getSplitPotsInfo.call(this, response)
  const openCards = isProdEnv ? _getOpenCardsInfo.call(this, response) : getOpenCardsInfo.call(this, response)
  const usersBalance = getUsersBalanceInfo.call(this, response)
  const showHandStrength = this.parseBool(source.dealerBestCards) && this.parseBool(source.userBestCards)
  const flopState = 'postFlop'

  gameState.flopState = flopState
  gameState.openCards = openCards
  gameState.handStrength = handStrengthInfo.handStrength
  gameState.currentBetAmount = 0
  gameState.timestamp = source.timestamp

  collectChips.timestamp = source.timestamp

  // Data event
  this.fireDataEvent('table-reveal-cards', gameState)

  // Animation events
  this.fireAnimationEvent('table-open-cards-open', openCards)
  this.fireAnimationEvent('table-move-chips-update-pot-amounts', gamePots)
  this.fireAnimationEvent('table-player-badge-balance', usersBalance)

  // console.log('Event: table-move-chips-update-pot-amounts', JSON.stringify(gamePots))

  if (showHandStrength) {
    this.fireAnimationEvent('table-player-hand-strength-show', handStrengthInfo)
  }

  // FIXME: Uncomment following when collectChips gets implemented at BE

  // if (this.parseBool(source.collectChips)) {
  this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)
  // }
}

export default {
  responseHandlers: [{
    triggerAction: 'RoundResponse',
    processMethod: processRoundDetails
  }]
}

// 1. Find out whether the response is for RIT round or not
// 2. Find out whether the response is FLOP/TURN/RIVER
// 3. Modify events data accordingly
