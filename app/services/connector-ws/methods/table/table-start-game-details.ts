import * as util from '../../utils'
import { TableConnector } from '@services'

function getPostBlindStatus(this: TableConnector, response: any) {
  if (!this.parseBool(response.autoPostBB)) return 0
  else if (this.parseBool(response.autoPostBB) && !this.parseBool(response.autoPostBBButtonClicked)) return 1
  else return 2
}

function getInitData(this: TableConnector, response) {
  const data: any = {
    dealerSeatId: -1,
    smallBlindSeatId: -1,
    bigBlindSeatId: -1,
    isPlaying: false,
    postBlindStatus: 0,
    // straddleSeatId: -1,
  }

  if (response) {
    const userInfo: any = Object.keys(response.details)
    for (const user of userInfo) {
      if (this.parseBool(user.d)) {
        data.dealerSeatId = this.parseInt(user.tableIndex)
      }
      if (this.parseBool(user.sb)) {
        data.smallBlindSeatId = this.parseInt(user.tableIndex)
      }
      if (this.parseBool(user.bb)) {
        data.bigBlindSeatId = this.parseInt(user.tableIndex)
      }
      // if (user.straddle === true) {
      //   res.straddleSeatId = this.parseInt(user.tableIndex)
      // }
    }

    if (this.parseBool(response.autoPostBB) || this.parseInt(response.autoPostBB) === 0) { (data.postBlindStatus = getPostBlindStatus.call(this, response)) }

    data.isPlaying = true
  }

  return data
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
  const data: any = {}

  if (response) {
    data.seatIndices = []
    const userInfo: any = Object.values(response.details)

    // FIXME: We do not get user cards everytime on game start, test following logic to debug this.

    for (const user of userInfo) {
      data.seatIndices.push(this.parseInt(user.tableIndex))
      // We do not have our own seatId or userId expicitly mentioned in this response, that's why we need to loop through all player details
      // and find the player where we do not have 'CB' as cards, those will be our cards to show in the game.
      if (this.parseBool(response.playing)) {
        const userCards = util.splitCardsUtil.call(this, this.parseString(user.playersCards))
        if (userCards[0] !== 'CB') {
          data.userCards = userCards
          data.currentUserSeatId = this.parseInt(user.tableIndex)
        }
      }
    }

    data.numberOfCards = getNumberOfCards.call(this, this.gameId)
  }

  return data
}

function processStartGame(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.allSeatsInfo = util.getSeatInfo.call(this, response)
    data.tableData = getInitData.call(this, response)
    data.seatIndices = getSeatIndices.call(this, response)
    data.tableChips = util.getTableChipsDetails.call(this, response)
    data.totalPotInfo = this.parseInt(response.totalPotAmount)
    data.timestamp = this.parseInt(response.timestamp)
    data.flopValue = 'preFlop'
  }

  // this.fireEvent('table-auto-start-game', data)

  // this.fireEvent('table-auto-seat-info', util.getSeatInfo.call(this, response))
  // this.fireEvent('table-auto-table-init-data', getInitData.call(this, response))
  // this.fireEvent('table-auto-deal-cards', getSeatIndices.call(this, response))
  // this.fireEvent('table-auto-pot-info', getTotalPotInfo.call(this, response))
  // this.fireEvent('table-auto-table-chips', util.getTableChipsDetails.call(this, response))
  // this.fireEvent('table-auto-flop-value', util.flopValueHandler.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'StartGameResponse',
    processMethod: processStartGame
  }]
}
