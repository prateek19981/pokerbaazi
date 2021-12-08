import { RoomHandler, Sentry } from '@services'
import { GAME_HAND_HISTORY } from '../sfs-connector-methods'

function getCardRank(this: RoomHandler, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else if (rank === '14') return 'A'
  else {
    Sentry.log(`Not found rank in HandHistoryResponse: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(this: RoomHandler, suit: string) {
  if (suit === 'heart') return 'H'
  else if (suit === 'spade') return 'S'
  else if (suit === 'club') return 'C'
  else if (suit === 'diamond') return 'D'
  else {
    Sentry.log(`Not found suit in HandHistoryResponse: ${JSON.stringify({ suit })}`)
    return null
  }
}

function getFormattedCards(this: RoomHandler, cards: any) {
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

function getPlayerDetails(this: RoomHandler, playerDetails: any) {
  const result = []

  if (playerDetails) {
    playerDetails.forEach(player => {
      result.push({
        username: this.parseString(player.playerName),
        winningAmount: this.parseFloat(player.winAmount),
        winType: this.parseString(player.winType),
        cardFlip: this.parseBool(player.isCardFlip),
        userPosition: this.parseString(player.playerPosition),
        holeCards: getFormattedCards.call(this, this.parseString(player.holeCards.join())),
        isFold: this.parseBool(player.isFold),
        isMuck: this.parseBool(player.isMuck),
        handRank: player.handRank,
      })
    })
  }

  return result
}

function getUserAction(this: RoomHandler, roundDetail: any) {
  const result = []

  if (roundDetail) {
    roundDetail.forEach(playerAction => {
      result.push({
        username: playerAction.playerName,
        userAction: playerAction.playerAction,
        amount: playerAction.betAmount,
        userPosition: playerAction.userPosition,
        time: playerAction.timeStamp,
      })
    })
  }

  return result
}

function getRoundDetails(this: RoomHandler, roundDetails: any) {
  const result = { preFlop: [], flop: [], turn: [], river: [] }

  if (roundDetails) {
    result.preFlop = getUserAction.call(this, roundDetails['PREFLOP'])
    result.flop = getUserAction.call(this, roundDetails['FLOP'])
    result.turn = getUserAction.call(this, roundDetails['TURN'])
    result.river = getUserAction.call(this, roundDetails['RIVER'])
  }

  return result
}

function processGameHandHistoryDetails(this: RoomHandler, response: any) {
  const source = response
  const result: any = { success: true, handHistory: [] }

  if (source.playersHandHistorySet && source.playersHandHistorySet) {
    const hands: any = Object.values(source.playersHandHistorySet)

    for (const hand of hands) {
      result.handHistory.push({
        handId: this.parseInt(hand.handId),
        numberOfPlayers: this.parseInt(hand.numberOfPlayers),
        hasRit: this.parseBool(hand.hasRit),
        numberOfHoleCards: this.parseInt(hand.numberOfHoleCards),
        communityCards: getFormattedCards.call(this, this.parseString(hand.communityCards?.join() || '')),
        communityCardsRIT: getFormattedCards.call(this, this.parseString(hand.communityCardsRIT?.join() || '')),
        playerDetails: getPlayerDetails.call(this, hand.playerDetailsData),
        roundDetails: getRoundDetails.call(this, hand.playerActionDetailMap),
        totalPot: this.parseFloat(hand.totalPot),
      })
    }
  }
  return result
}

async function getGameHandHistory(this: RoomHandler) {
  try {
    const response: any = await this.emitAsync(
      GAME_HAND_HISTORY, null, [{
        triggerAction: GAME_HAND_HISTORY,
        processMethod: processGameHandHistoryDetails,
      }],
    )
    return response
  } catch {
    return { success: false }
  }
}

export default {
  requestMethod: getGameHandHistory,
}
