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

function getGameStateInfo(this: TableConnector, response: any) {
  const source = response.classObj

  return {
    gameTotalPotAmount: this.parseInt(source.totalPotAmount),
    userInGame: false,
    userSeatId: this.parseInt(source.tableIndex),
    flopState: 'preFlop'
  }
}

function getShowCardsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { userCards: [], userSeatId: -1 }
  if (source.flipPlayerCards) {
    const { userSeatId } = getGameStateInfo.call(this, response)
    const userInfo: any = Object.values(source.flipPlayerCards)
    for (const user of userInfo) {
      const cards = getFormattedCards.call(this, this.parseString(user.playersCards))
      const seatId = this.parseInt(user.tableIndex)
      result.userCards.push({ cards, seatId })
    }
    result.userSeatId = userSeatId
  }

  result.timestamp = source.timestamp

  return result
}

function processFlipCardsDetails(this: TableConnector, response: any) {
  const showCards = getShowCardsInfo.call(this, response)

  // Animation event

  this.fireEvent('table-show-cards', showCards)
}

export default {
  responseHandlers: [{
    triggerAction: 'FlipCardResponse',
    processMethod: processFlipCardsDetails
  }]
}
