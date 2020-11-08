import * as util from './utils'
import { TableConnector } from '@services'

function getPostBlindStatus(this: TableConnector, response: any) {
  if (!this.parseBool(response.autoPostBB)) return 0
  else if (this.parseBool(response.autoPostBB) && !this.parseBool(response.autoPostBBButtonClicked)) return 1
  else return 2
}

function getInitData(this: TableConnector, response) {
  if (response && response.details) {

    const res: any = {}
    const userInfo: any = Object.keys(response.details)
    for (const user of userInfo) {
      if (this.parseBool(user.d)) {
        res.dealerSeatId = this.parseInt(user.tableIndex)
      }
      if (this.parseBool(user.sb)) {
        res.smallBlindSeatId = this.parseInt(user.tableIndex)
      }
      if (this.parseBool(user.bb)) {
        res.bigBlindSeatId = this.parseInt(user.tableIndex)
      }
    // if (this.parseBool(user.straddle)) {
    //   res.straddleSeatId = this.parseInt(user.tableIndex)
    // }
    }

    res.isPlaying = true

    if (this.parseInt(response.autoPostBB) || this.parseInt(response.autoPostBB) === 0) {
      (res.postBlindStatus = getPostBlindStatus.call(this, response))
    }

    return res
  }

  return {
    dealerSeatId: -1,
    smallBlindSeatId: -1,
    bigBlindSeatId: -1,
    isPlaying: false,
    postBlindStatus: 0,
    // straddleSeatId: -1,
  }
}

function getNumberOfCards(this: TableConnector, gameType: number) {
  switch (gameType) {
    case 1:
      return 2
    case 2:
      return 4
    default:
      return 5
  }
}

function getSeatIndices(this: TableConnector, response) {
  const indices: number[] = []
  let cards: string[] = []
  let currentUserSeatId

  const tableIndex = this.parseInt(response.tableIndex)
  const userInfo: any = Object.values(response.details)

  // TODO: We do not get user cards everytime on game start, test following logic to debug this.

  for (const user of userInfo) {
    indices.push(this.parseInt(user.tableIndex))
    // We do not have our own seatId or userId expicitly mentioned in this response, that's why we need to loop through all player details
    // and find the player where we do not have 'CB' as cards, those will be our cards to show in the game.
    if (this.parseBool(response.playing)) {
      const userCards = util.splitCardsUtil.call(this, this.parseString(user.playersCards))
      if (userCards[0] !== 'CB') {
        cards = userCards
        currentUserSeatId = this.parseInt(user.tableIndex)
      }
    }
  }

  return { seatIndices: indices, userCards: cards, currentUserSeatId, numberOfCards: getNumberOfCards.call(this, this.gameId) }
}

function getTotalPotInfo(this: TableConnector, response) {
  return { totalPotAmount: this.parseInt(response.totalPotAmount) }
}

function processStartGame(this: TableConnector, response) {
  this.emit('auto-seat-info', util.getSeatInfo.call(this, response))
  this.emit('auto-table-init-data', getInitData.call(this, response))
  this.emit('auto-deal-cards', getSeatIndices.call(this, response))
  this.emit('auto-pot-info', getTotalPotInfo.call(this, response))
  this.emit('auto-table-chips', util.getTableChipsDetails.call(this, response))
  this.emit('auto-flop-value', util.flopValueHandler.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'StartGameResponse',
    processMethod: processStartGame
  }]
}
