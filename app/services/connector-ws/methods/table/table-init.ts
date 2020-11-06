import { TableConnector } from '../../connector'
import * as util from './utils'

async function init(this: TableConnector, roomId, tournamentId, serverId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'InitRequest', {
      messageId: -1,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )

  const seatInfo = util.getSeatInfo(response)
  const tableInfo = util.getTableInfo(response)
  const tableInitData = util.getTableInitData(response)
  const potInfo = util.getPotInfo(response)
  const waitingList = util.getWaitingList(response)
  const tableChips = util.getTableChips(response)
  const sitOutDetails = util.getSitOutDetails(response)
  const dealCardsDetails = util.getDealCards(response)
  const timerDetails = util.getRemainingTimeInit(response)
  const showStaticBackCards = util.getStaticBackCards(response)

  const ritTableCards = (response.timerResponse && util.getCards(response.timerResponse.dealerCardsRit)) || []
  const nonRitTableCards = (response.timerResponse && util.getCards(response.timerResponse.dealerCards)) || []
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

  // getInitData.call(this, response.classObj, gameType)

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
