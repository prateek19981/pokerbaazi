import { TableConnector } from '@services'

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

function getSplitPotsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gamePots: [], timestamp: 0 }

  Object.values(source.potBetOrder || { }).forEach(pot => result.gamePots.push(this.parseInt(pot)))
  Object.values(source.potBetOrderRit || { }).forEach(pot => result.gamePots.push(this.parseInt(pot)))

  result.timestamp = source.timestamp

  return result
}

function getHandStrengthInfo(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.handStrength) {
    return this.parseString(source.handStrength)
  }

  return ''
}

function getOpenCardsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { openCards: { }, timestamp: 0 }

  if (source.dealerCards) {
    result.openCards = getFormattedCards.call(this, this.parseString(source.dealerCards))
  }

  result.timestamp = source.timestamp

  return result
}

function getFlopInfo(this: TableConnector, response: any) {
  return 'postFlop'
}

function processRoundDetails(this: TableConnector, response: any) {
  const gameState: any = { }
  const uiState: any = { }
  const collectChips: any = { }

  const gamePots = getSplitPotsInfo.call(this, response)
  const openCards = getOpenCardsInfo.call(this, response)
  const handStrength = getHandStrengthInfo.call(this, response)
  const flopState = getFlopInfo.call(this, response)

  gameState.flopState = flopState
  gameState.openCards = openCards // FIXME: Do we need this in model also?
  gameState.timestamp = response.classObj.timestamp

  uiState.handStrength = handStrength
  uiState.timestamp = response.classObj.timestamp

  collectChips.timestamp = response.classObj.timestamp

  this.fireEvent('table-game-state', gameState)
  this.fireEvent('table-ui', uiState)

  // Animation event
  // Here we have reveal cards animation, collect chips animation and pot split animation

  this.fireEvent('table-reveal-cards', openCards)
  this.fireEvent('table-collect-chips', collectChips)
  this.fireEvent('table-pots', gamePots)

}

export default {
  responseHandlers: [{
    triggerAction: 'RoundResponse',
    processMethod: processRoundDetails
  }]
}
