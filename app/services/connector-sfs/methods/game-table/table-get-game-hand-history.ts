import reverse from 'lodash/reverse'
import { RoomHandler, SfsConnector } from '../../connector'
import { TABLE_EVENT, ZOOM_LOBBY_EVENT } from '../sfs-connector-methods'
import { roomManager } from '../../room-manager'
import { Logger } from '@baazi-games/rn-services-logger'
import { ErrorHandler } from '@services'

interface evDetails {
  equity_pot_details: any,
  is_availed: boolean,
  profit_loss: number,
  round_name: string,
  amount_won: number
}

interface PlayerDetailResponse {
  handRankList: Array<any>,
  holeCards: Array<string>,
  isCardFlip: boolean,
  isFold: boolean,
  isMuck: boolean,
  playerAnonymousName: string | null,
  playerId: number,
  playerName: string,
  playerPosition: string,
  seatId: number,
  startingChips: number,
  winAmount: number,
  winType: string
  evChopDetails?: evDetails,
}

function getCardRank(this: SfsConnector, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else if (rank === '14') return 'A'
  else {
    ErrorHandler.log(`Not found rank in HandHistoryResponse: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getFormattedCards(this: SfsConnector, cards: any, numberOfCards = 5) {
  const result = []

  cards.forEach((card) => {
    const cardNo = isNaN(card.slice(0, 2)) ? card.slice(0, 1) : card.slice(0, 2)
    const cardName = card.slice(cardNo.length, cardNo.length + 1)
    result.push(`${cardNo > 10 ? getCardRank.call(this, cardNo) : cardNo}${cardName}`)
  })

  const numberOfCardBack = numberOfCards - cards.length
  if (numberOfCardBack) {
    result.push(...Array(numberOfCardBack).fill('CB'))
  }

  return result
}

function getHoleCards(this: SfsConnector, cards: any, numberOfHoleCards: number) {
  if (!cards) {
    return []
  }
  return getFormattedCards.call(this, cards, numberOfHoleCards)
}

function getEvChopDetails(this: SfsConnector, evChopDetails: evDetails) {

  const result = {
    isAvailed: this.parseBool(evChopDetails?.is_availed) || false,
    profitLoss: this.parseFloat(evChopDetails?.profit_loss) || 0,
    potAmount: this.parseFloat(evChopDetails?.equity_pot_details?.pot_amount) || 0,
    equity: this.parseFloat(evChopDetails?.equity_pot_details?.equity_percentage) || 0,
    roundName: evChopDetails?.round_name,
    amountWon: this.parseFloat(evChopDetails?.amount_won) || 0
  }

  return result
}

function getPlayerDetails(this: SfsConnector, playerDetails: Array<PlayerDetailResponse>, numberOfHoleCards: number) {
  const result = []

  if (playerDetails) {
    playerDetails.forEach((player) => {
      result.push({
        username: this.parseString(player.playerName),
        winningAmount: this.parseFloat(player.winAmount),
        winType: this.parseString(player.winType),
        cardFlip: this.parseBool(player.isCardFlip),
        userPosition: this.parseString(player.playerPosition),
        holeCards: getHoleCards.call(this, player.holeCards, numberOfHoleCards),
        isFold: this.parseBool(player.isFold),
        isMuck: this.parseBool(player.isMuck),
        handRank: player.handRankList.map((item) => ({ rank: item.handRank, isWin: item.isWin })),
        seatId: this.parseInt(player.seatId),
        startingChips: this.parseFloat(player.startingChips),
        evChopDetails: getEvChopDetails.call(this, player.evChopDetails)
      })
    })
  }

  return result
}

function getUserAction(this: SfsConnector, roundDetail: any, playerPositionMap: any) {
  const result = []

  if (roundDetail) {
    roundDetail.forEach((playerAction) => {
      result.push({
        username: playerAction.playerName,
        userAction: playerAction.playerAction,
        amount: playerAction.betAmount,
        userPosition: playerPositionMap[playerAction.playerName],
        time: playerAction.timeStamp,
      })
    })
  }

  return result
}

// sort user actions as per timestamp
function validateRoundDetails(roundDetails: any) {
  try {
    // fix user action order issue
    for (const round in roundDetails) {
      if (Array.isArray(roundDetails[round])) {
        roundDetails[round].sort((a, b) => {
          return a.timeStamp - b.timeStamp
        })
      }
    }
  } catch (e) {
    Logger.error(e)
  }
}

function getRoundDetails(this: SfsConnector, roundDetails: any, playerDetailsData: Array<PlayerDetailResponse>) {
  const result = { preFlop: [], flop: [], turn: [], river: [] }

  const playerPositionMap = playerDetailsData.reduce(
    (previousValue, currentValue) => ({
      ...previousValue,
      [currentValue.playerName]: currentValue.playerPosition,
    }),
    {},
  )

  if (roundDetails) {
    result.preFlop = getUserAction.call(this, roundDetails['PREFLOP'], playerPositionMap)
    result.flop = getUserAction.call(this, roundDetails['FLOP'], playerPositionMap)
    result.turn = getUserAction.call(this, roundDetails['TURN'], playerPositionMap)
    result.river = getUserAction.call(this, roundDetails['RIVER'], playerPositionMap)
  }

  return result
}

function getTotalEVChop (this: SfsConnector, playerDetailsData: Array<PlayerDetailResponse>) {
  const amount = playerDetailsData.reduce(
    (acc, player) => acc + this.parseFloat(player?.evChopDetails?.profit_loss || 0), 0
  )

  return amount
}

function processGameHandHistoryDetails(this: RoomHandler, response: any) {
  const source = response
  const result: any = { success: true, handHistory: [] }

  if (source.playersHandHistorySet) {
    const hands: any = Object.values(source.playersHandHistorySet)
    const reverseHands = reverse(hands)

    for (const hand of reverseHands) {
      const communityCards = getFormattedCards.call(this, hand.communityCards)
      const communityCardsRIT = (this.parseBool(hand.hasRit) && hand.communityRITCards) && getFormattedCards.call(this, hand.communityRITCards).slice(0, hand.communityRITCards.length)

      if (communityCardsRIT && communityCardsRIT.length < 5) {
        communityCardsRIT.unshift(...communityCards.slice(0, 5 - communityCardsRIT.length))
      }

      validateRoundDetails(hand.playerActionDetailMap)
      const roundDetails = getRoundDetails.call(this, hand.playerActionDetailMap, hand.playerDetailsData)

      let smallBlind = hand.smallBlind
      let bigBlind = hand.bigBlind

      if (!smallBlind || !bigBlind) {
        smallBlind = this.gameState.gameSmallBlind
        bigBlind = this.gameState.gameBigBlind
      }

      result.handHistory.push({
        handId: this.parseInt(hand.handId),
        numberOfPlayers: this.parseInt(hand.numberOfPlayers),
        hasRit: this.parseBool(hand.hasRit),
        numberOfHoleCards: this.parseInt(hand.numberOfHoleCards),
        playerDetails: getPlayerDetails.call(this, hand.playerDetailsData, hand.numberOfHoleCards),
        roundDetails,
        totalPot: this.parseFloat(hand.totalPot),
        communityCards,
        communityCardsRIT,
        bigBlind,
        smallBlind,
        totalEVChop: getTotalEVChop.call(this, hand.playerDetailsData)
      })
    }
  }
  return result
}

async function getZoomHandHistory(this:SfsConnector, uniquePlayerId:number, roomName:string) {
  try {
    const params = {
      id: uniquePlayerId,
    }
    const roomObject = this.sfs.getRoomByName(roomName)

    if (!roomObject?.containsUser(this.sfs.mySelf)) {
      throw (new Error(`${roomName} not connected`))
    }

    const roomHandler = roomManager.getRoomUsingUniquePlayerId(uniquePlayerId).roomHandler

    const response: any = await this.emitAsync(ZOOM_LOBBY_EVENT.HAND_HISTORY, params, roomName, [
      {
        triggerAction: ZOOM_LOBBY_EVENT.HAND_HISTORY,
        processMethod: processGameHandHistoryDetails.bind(roomHandler),
      },
    ])
    return response[ZOOM_LOBBY_EVENT.HAND_HISTORY]
  } catch {
    return { success: false, handHistory: [] }
  }
}

async function getHandHistory(this:RoomHandler) {
  try {
    const params = null

    const response: any = await this.emitAsync(TABLE_EVENT.HAND_HISTORY, params, this.room.name, [
      {
        triggerAction: TABLE_EVENT.HAND_HISTORY,
        processMethod: processGameHandHistoryDetails,
      },
    ])
    return response[TABLE_EVENT.HAND_HISTORY]
  } catch {
    return { success: false, handHistory: [] }
  }
}

async function getGameHandHistory(this:SfsConnector | RoomHandler, uniquePlayerId: number, roomName: string) {
  if (uniquePlayerId) {
    return await getZoomHandHistory.call((this as SfsConnector), uniquePlayerId, roomName)
  } else {
    return await getHandHistory.call((this as RoomHandler))
  }
}

export default {
  requestMethod: getGameHandHistory,
}
