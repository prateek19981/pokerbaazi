import { getUnixTimeStamp } from '@baazi-games/js-common-utils'
import { Logger } from '@baazi-games/rn-services-logger'
import { TableConnector } from '../../connector'
import { ErrorHandler } from '@services'
import { CARD_SUITS } from '@constants'

function getCardRank(this: TableConnector, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else if (rank === '14') return 'A'
  else {
    ErrorHandler.log(`Not found rank in HandHistoryResponse: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(this: TableConnector, suit: string) {
  if (suit === CARD_SUITS.HEART) return 'H'
  else if (suit === CARD_SUITS.SPADE) return 'S'
  else if (suit === CARD_SUITS.CLUB) return 'C'
  else if (suit === CARD_SUITS.DIAMOND) return 'D'
  else {
    ErrorHandler.log(`Not found suit in HandHistoryResponse: ${JSON.stringify({ suit })}`)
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
        handRank: player.handRank,
        seatId: this.parseInt(player.playerIndex + 1),
        startingChips: this.parseFloat(player.startingChips),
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

function validateRound(round: any[]) {
  try {
    if (round.length >= 2) {
      let shouldUpdateTime = false
      for (let i = 0; i < round.length - 1; i++) {
        const HH1 = round[i].TIME?.split('-')[0]
        const HH2 = round[i + 1].TIME?.split('-')[0]

        if (Number(HH1) === 23 && Number(HH2) === 0) {
          shouldUpdateTime = true
          break
        }
      }

      // shift time one hour before if the round is played between 23 and 00 hours
      if (shouldUpdateTime) {
        round.forEach((r) => {
          const arr = r.TIME.split('-')
          let hh = 22
          if (Number(arr[0]) === 0) {
            hh = 23
          }
          arr.shift()
          r.TIME = `${hh}${arr.reduce((p: string, a: string) => `${p}-${a}`, '')}`
        })
      }
    }
  } catch (e) {
    ErrorHandler.log(e)
  }
}

// check for user action OTHER and make it to POST_BB or STRADDLE
function validateRoundDetails(roundDetails: any, bigBlind: number) {
  const preflop = []

  // fix for user action is Other
  if (roundDetails['PRE FLOP']) {
    roundDetails['PRE FLOP'].forEach((playerAction) => {
      const userAction = playerAction.ACTION
      const amount = Number(playerAction.AMOUNT)

      // case for straddle, post bb
      if (userAction === 'OTHER') {
        if (amount === 0) {
          return // filter out actions with OTHER and 0 amount
        }

        if (amount === bigBlind) {
          playerAction.ACTION = 'POSTBB'
        } else if (amount === 2 * bigBlind) {
          playerAction.ACTION = 'STRADDLE'
        }
      }

      preflop.push(playerAction)
    })
  }
  roundDetails['PRE FLOP'] = preflop

  try {
    // fix user action order issue
    for (const round in roundDetails) {
      if (Array.isArray(roundDetails[round])) {
        validateRound(roundDetails[round])
        roundDetails[round] = roundDetails[round].sort((a, b) => {
          return getUnixTimeStamp(a.TIME, 'HH-mm-ss-SSS') - getUnixTimeStamp(b.TIME, 'HH-mm-ss-SSS')
        })
      }
    }
  } catch (e) {
    Logger.error(e)
  }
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
      let smallBlind = hand.smallBlind
      let bigBlind = hand.bigBlind

      if (!smallBlind || !bigBlind) {
        smallBlind = this.gameState.gameSmallBlind
        bigBlind = this.gameState.gameBigBlind
      }

      validateRoundDetails(hand.roundDetails, bigBlind)
      const roundDetails = getRoundDetails.call(this, hand.roundDetails)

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
        smallBlind,
        ante: hand.ante ?? 0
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
