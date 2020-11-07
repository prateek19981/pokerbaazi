import * as util from './utils'
import { TableConnector } from '@services'

function getPostBlindStatus(this: TableConnector, response: any) {
  if (!response.autoPostBB) return 0
  else if (response.autoPostBB && !response.autoPostBBButtonClicked) return 1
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
    timestamp: 0,
  }

  if (response) {
    const userInfo: any = Object.keys(response.details)
    for (const user of userInfo) {
      if (user.d === true) {
        data.dealerSeatId = this.parseInt(user.tableIndex)
      }
      if (user.sb === true) {
        data.smallBlindSeatId = this.parseInt(user.tableIndex)
      }
      if (user.bb === true) {
        data.bigBlindSeatId = this.parseInt(user.tableIndex)
      }
      // if (user.straddle === true) {
      //   res.straddleSeatId = this.parseInt(user.tableIndex)
      // }
    }

    if (response.autoPostBB || response.autoPostBB === 0) { (data.postBlindStatus = getPostBlindStatus.call(this, response)) }

    data.isPlaying = true
    data.timestamp = this.parseInt(response.timestamp)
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
  const data: any = { timestamp: 0 }
  if (response) {
    data.seatIndices = []
    const userInfo: any = Object.values(response.details)
    for (const user of userInfo) {
      data.seatIndices.push(this.parseInt(user.tableIndex))
      if (response.playing) {
        const userCards = util.splitCardsUtil.call(this, user.playersCards)
        if (userCards[0] !== 'CB') {
          data.userCards = userCards
          data.currentUserSeatId = this.parseInt(user.tableIndex)
        }
      }
    }
    data.numberOfCards = getNumberOfCards.call(this, 1)
    data.timestamp = this.parseInt(response.timestamp)

  }
  return data
}

function getTotalPotInfo(this: TableConnector, response) {
  const data: any = { timestamp: 0 }
  if (response) {
    data.totalPotAmount = this.parseInt(response.totalPotAmount)
    data.timestamp = this.parseInt(response.timestamp)
  }
  return data
}

function processStartGame(this: TableConnector, response) {
  this.emit('seatInfo', util.getSeatInfo.call(this, response))
  this.emit('tableInitData', getInitData.call(this, response))
  this.emit('dealCards', getSeatIndices.call(this, response))
  this.emit('potInfo', getTotalPotInfo.call(this, response))
  this.emit('tableChips', util.getTableChipsDetails.call(this, response))
  this.emit('flopValue', util.flopValueHandler.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'StartGameResponse',
    processMethod: processStartGame,
  }]
}
