import { ErrorHandler, TableConnector } from '@services'
import { CARD_SUITS } from '@constants'

function getCardRank(this: TableConnector, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else if (rank === '14') return 'A'
  else {
    ErrorHandler.log(`Not found rank in FlipCardResponse: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(this: TableConnector, suit: string) {
  if (suit === CARD_SUITS.HEART) return 'H'
  else if (suit === CARD_SUITS.SPADE) return 'S'
  else if (suit === CARD_SUITS.CLUB) return 'C'
  else if (suit === CARD_SUITS.DIAMOND) return 'D'
  else {
    ErrorHandler.log(`Not found suit in FlipCardResponse: ${JSON.stringify({ suit })}`)
    return null
  }
}

function getFormattedCards(this: TableConnector, cards: any) {
  const result = []

  if (cards) {
    cards.split('~').toString().split(',').forEach(item => {

      item = this.parseString(item)

      if (item === 'card_back') {
        result.push('CB')
      } else if (item === '0' || item === '1') {
      } else if (item === 'null') {
        result.push(null)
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

function getShowCardsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { userCards: [], gameHandId: null, timestamp: 0 }

  if (source.flipPlayerCards) {
    const userInfo: any = Object.values(source.flipPlayerCards)

    for (const user of userInfo) {
      const cards = getFormattedCards.call(this, this.parseString(user.playersCards))
      const seatId = this.parseInt(user.tableIndex)
      result.userCards.push({ cards, seatId })
    }
  }

  result.gameHandId = this.parseInt(source.playGroupId)
  result.timestamp = source.timestamp

  return result
}

function processFlipCardsDetails(this: TableConnector, response: any) {
  const showCards = getShowCardsInfo.call(this, response)

  // Animation event
  if (showCards.userCards?.length) {
    this.fireAnimationEvent('table-deal-cards-open-cards', showCards)
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'FlipCardResponse',
    processMethod: processFlipCardsDetails
  }]
}
