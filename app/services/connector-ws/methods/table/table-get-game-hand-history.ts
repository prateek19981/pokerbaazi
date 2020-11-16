import { TableConnector } from '../../connector'
import { types } from 'mobx-state-tree'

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

function getPlayerDetails(this: TableConnector, playerDetails: any) {
  const result = []
  if (playerDetails) {
    playerDetails.forEach(player => {
      result.push({
        username: this.parseString(player.username),
        winningAmount: this.parseInt(player.winnings),
        winType: this.parseString(player.winType),
        cardFlip: this.parseBool(player.cardFlip),
        userCards: player.userCards,
        userPosition: this.parseString(player.playerPosition),
        holeCards: getFormattedCards.call(this, this.parseString(player.holeCards.join()))
      })
    })
  }
  return result
}

function getUserAction(this: TableConnector, roundDetail: any) {
  const result = []
  roundDetail && roundDetail.forEach(playerAction => {
    result.push({
      username: playerAction.USERNAME,
      userAction: playerAction.ACTION,
      amount: playerAction.AMOUNT,
      userPosition: playerAction.POSITION,
      time: playerAction.TIME,
    })
  })
  return result
}

function getRoundDetails(this: TableConnector, roundDetails: any) {
  const result = { preFlop: [], flop: [], turn: [], river: [] }
  if (roundDetails) {
    result.preFlop = getUserAction.call(this, roundDetails['PRE FLOP'])
    result.flop = getUserAction.call(this, roundDetails['FLOP'])
    result.turn = getUserAction.call(this, roundDetails['TURN'])
    result.river = getUserAction.call(this, roundDetails['RIVER'])
  }
  return result
}

function processGameHandHistoryDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { handHistory: [] }
  if (source && source.data && source.data.hands) {
    const hands: any = Object.entries(source.data.hands)
    for (const [key, value] of hands) {
      const historyItem: any = {}
      historyItem.handId = this.parseInt(value.handId)
      historyItem.numberOfPlayers = this.parseInt(value.playerCount)
      historyItem.hasRit = this.parseBool(value.runItTwice)
      historyItem.numberOfHoleCards = this.parseInt(value.noOfHoleCards)
      historyItem.communityCards = getFormattedCards.call(this, this.parseString(value.communityCards.join()))
      historyItem.communityCardsRIT = getFormattedCards.call(this, this.parseString(value.communityCardsRIT.join()))

      historyItem.playerDetails = getPlayerDetails.call(this, value.playerDetails)
      historyItem.roundDetails = getRoundDetails.call(this, value.roundDetails)
      historyItem.totalPot = this.parseFloat(value.totalPot)

      result.handHistory.push(historyItem)
    }
  }

  return result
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

  return processGameHandHistoryDetails.call(this, response)
}

export default {
  requestMethod: getGameHandHistory
}
