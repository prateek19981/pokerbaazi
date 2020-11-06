import { TableConnector } from '../../connector'
import * as util from './utils'

async function init(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'InitRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      messageId: -1,
      sessionId: session.SESSION_ID,
    }
  )

  const seatInfo = util.getSeatInfo.call(this, response)
  const tableInfo = util.getTableInfo.call(this, response)
  const tableInitData = util.getTableInitData.call(this, response)
  const potInfo = util.getPotInfo.call(this, response)
  const waitingList = util.getWaitingList.call(this, response)
  const tableChips = util.getTableChips.call(this, response)
  const sitOutDetails = util.getSitOutDetails.call(this, response)
  const dealCardsDetails = util.getDealCards.call(this, response)
  const timerDetails = util.getRemainingTimeInit.call(this, response)
  const showStaticBackCards = util.getStaticBackCards.call(this, response)

  const ritTableCards = (response.timerResponse && util.getCards.call(this, response.timerResponse.dealerCardsRit)) || []
  const nonRitTableCards = (response.timerResponse && util.getCards.call(this, response.timerResponse.dealerCards)) || []
  const allTableCards = [...ritTableCards, ...nonRitTableCards]
  const staticTableCards = response.spectators && response.spectators.dealerCards ? { cards: allTableCards } : null

  const playerStateChange = response.playerInGame ? { userSeatId: parseInt(response.tableIndex), status: 0 } : null

  // FIXME: Remove all events below once integrated with poker-table-view model.

  this.emit('seatInfo', seatInfo)
  this.emit('tableInfo', tableInfo)
  this.emit('tableInitData', tableInitData)
  this.emit('potInfo', potInfo)
  this.emit('waitingList', waitingList)

  response.spectators && this.emit('tableChips', tableChips)
  response.timerResponse && response.spectators && this.emit('showStaticBackCards', showStaticBackCards)
  response.spectators && response.spectators.dealerCards && this.emit('staticTableCards', staticTableCards)
  dealCardsDetails.seatIndices.length && this.emit('dealCards', dealCardsDetails)
  response.playerInGame && this.emit('playerStateChange', playerStateChange)
  response.timerResponse && this.emit('showSpinner', timerDetails)
  response.sitOutCheckBox && this.emit('sitOutDetails', sitOutDetails)

  // return {
  //   seatInfo,
  //   tableInfo,
  //   tableInitData,
  //   potInfo,
  //   waitingList,
  //   tableChips,
  //   showStaticBackCards,
  //   staticTableCards,
  //   playerStateChange,
  //   sitOutDetails,
  //   dealCardsDetails,
  //   timerDetails,
  // }

  // getInitData.call(this, response.classObj)

  // return await this.waitAsync([
  //   'seatInfo',
  //   'tableInfo',
  //   'tableInitData',
  //   'potInfo',
  //   'waitingList',
  // ])
}

export default {
  requestMethod: init
}
