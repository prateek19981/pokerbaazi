import { Logger } from '@baazi-games/rn-services-logger'
import { Sentry } from '@baazi-games/rn-services-sentry'
import { TableConnector } from '../../connector'

function getCardRank(this: TableConnector, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else if (rank === '14') return 'A'
  else {
    Sentry.log(`Not found rank in HandHistoryResponse: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(this: TableConnector, suit: string) {
  if (suit === 'heart') return 'H'
  else if (suit === 'spade') return 'S'
  else if (suit === 'club') return 'C'
  else if (suit === 'diamond') return 'D'
  else {
    Sentry.log(`Not found suit in HandHistoryResponse: ${JSON.stringify({ suit })}`)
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
        const cardRank = this.parseInt(cardsSplitted[1]) > 10
          ? getCardRank.call(this, this.parseString(cardsSplitted[1]))
          : this.parseString(cardsSplitted[1])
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
        winningAmount: this.parseFloat(player.winnings),
        winType: this.parseString(player.winType),
        cardFlip: this.parseBool(player.cardFlip),
        userPosition: this.parseString(player.playerPosition),
        holeCards: getFormattedCards.call(this, this.parseString(player.holeCards.join())),
        isFold: this.parseBool(player.isFold),
        isMuck: this.parseBool(player.isMuck),
        handRank: player.handRank
      })
    })
  }

  return result
}

function getUserAction(this: TableConnector, roundDetail: any) {
  const result = []

  if (roundDetail) {
    roundDetail.forEach(playerAction => {
      result.push({
        username: playerAction.USERNAME,
        userAction: playerAction.ACTION,
        amount: playerAction.AMOUNT,
        userPosition: playerAction.POSITION,
        time: playerAction.TIME,
      })
    })
  }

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
  const result: any = { success: true, handHistory: [] }

  if (source.data && source.data.hands) {
    const hands: any = Object.values(source.data.hands)

    for (const hand of hands) {
      const roundDetails = getRoundDetails.call(this, hand.roundDetails)

      let smallBlind = ''
      let bigBlind = ''
      roundDetails?.preFlop.forEach(user => {
        if (user.userAction === 'SB')
          smallBlind = user.amount
        if (user.userAction === 'BB')
          bigBlind = user.amount
      })

      result.handHistory.push({
        handId: this.parseInt(hand.handId),
        numberOfPlayers: this.parseInt(hand.playerCount),
        hasRit: this.parseBool(hand.runItTwice),
        numberOfHoleCards: this.parseInt(hand.noOfHoleCards),
        communityCards: getFormattedCards.call(this, this.parseString(hand.communityCards?.join() || '')),
        communityCardsRIT: getFormattedCards.call(this, this.parseString(hand.communityCardsRIT?.join() || '')),
        playerDetails: getPlayerDetails.call(this, hand.playerDetails),
        roundDetails,
        totalPot: this.parseFloat(hand.totalPot),
        bigBlind,
        smallBlind
      })
    }
  }

  return result
}

async function getGameHandHistory(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'HandHistoryRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        sessionId: session.SESSION_ID,
      },
    )
    Logger.log(JSON.stringify(response))
    return processGameHandHistoryDetails.call(this, response)
  } catch {
    return { success: false }
  }
}

export default {
  requestMethod: getGameHandHistory
}
