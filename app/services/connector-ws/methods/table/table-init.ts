import * as utils from './utils'
import { RegularTableConnector } from '../../connector'

function getInitData(this: RegularTableConnector, response, gameType) {

  const seatInfo = utils.getSeatInfo(response)
  const roomInfo = utils.getRoomInfo(response)
  const gameInitData = utils.getGameInitData(response)
  const potInfo = utils.getPotInfo(response)
  const waitingList = utils.getWaitingList(response)
  const tableChips = utils.getTableChips(response)
  const sitOutDetails = utils.getSitOutDetails(response)
  const dealCardsDetails = utils.getDealCards(response)
  const timerDetails = utils.getRemainingTimeInit(response)
  const showStaticBackCards = utils.getStaticBackCards(response)

  const ritTableCards = (response.timerResponse && utils.splitCardsUtil(response.timerResponse.dealerCardsRit)) || []
  const nonRitTableCards = (response.timerResponse && utils.splitCardsUtil(response.timerResponse.dealerCards)) || []
  const allTableCards = [...ritTableCards, ...nonRitTableCards]
  const staticTableCards = response.spectators && response.spectators.dealerCards ? { cards: allTableCards } : null

  const playerStateChange = response.playerInGame ? { seatId: Number(response.tableIndex), status: 0 } : null

  // FIXME: Remove all events below once integrated with poker-table-view model.

  this.emit('seatInfo', seatInfo)
  this.emit('roomInfo', roomInfo)
  this.emit('gameInitData', gameInitData)
  this.emit('potInfo', potInfo)
  this.emit('waitingList', waitingList)

  response.spectators && this.emit('tableChips', tableChips)
  response.timerResponse && response.spectators && this.emit('showStaticBackCards', showStaticBackCards)
  response.spectators && response.spectators.dealerCards && this.emit('staticTableCards', staticTableCards)
  dealCardsDetails.seatIndices.length && this.emit('dealCards', dealCardsDetails)
  response.playerInGame && this.emit('playerStateChange', playerStateChange)
  response.timerResponse && this.emit('showSpinner', timerDetails)
  response.sitOutCheckBox && this.emit('sitOutDetails', sitOutDetails)

  return {
    seatInfo,
    roomInfo,
    gameInitData,
    potInfo,
    waitingList,
    tableChips,
    showStaticBackCards,
    staticTableCards,
    playerStateChange,
    sitOutDetails,
    dealCardsDetails,
    timerDetails,
  }
}

async function init(this: RegularTableConnector, roomId, tournamentId, serverId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'InitRequest',
    classObj: {
      messageId: -1,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  const response = await this._socket.emitAsync('request', request)
  return getInitData.call(this, response.classObj, gameType)
}

export default {
  requestMethod: init,
}
