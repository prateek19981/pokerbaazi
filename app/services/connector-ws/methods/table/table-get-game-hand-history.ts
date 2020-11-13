import { TableConnector } from '../../connector'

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

function processGameHandHistoryDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { handStrengthDetails: { } }

  if (source.data && source.data.hands) {

    const hands: any = Object.entries(response.data.hands)
    for (const [key, value] of hands) {
      const communityCards = getFormattedCards.call(this, this.parseString(value.communityCards.join()))
      const communityCardsRIT = getFormattedCards.call(this, this.parseString(value.communityCardsRIT.join()))

      const playerDetails = value.playerDetails.map(player => {
        const holeCards = getFormattedCards.call(this, this.parseString(player.holeCards.join()))

        return { ...player, holeCards }
      })

      result.handStrengthDetails[key] = { ...value, communityCards, communityCardsRIT, playerDetails }
      result.timestamp = source.timestamp
    }
  }

  // this.fireEvent('table-hand-history-response', result)
}

async function getGameHandHistory(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'HandHistoryRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID
    }
  )

  processGameHandHistoryDetails.call(this, response)
}

export default {
  requestMethod: getGameHandHistory
}
