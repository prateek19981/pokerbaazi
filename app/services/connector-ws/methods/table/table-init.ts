import { TableConnector } from '../../connector'
import * as util from './utils'

function processInitDetails(this: TableConnector, response) {
  if (response) {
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
    const winnerInfo = util.getWinnerInfo.call(this, response)
    const winnerBalance = util.getWinnerBalance.call(this, response)
    const autoMuckCards = util.getAutoMuckCards.call(this, response)
    const openCards = util.getOpenCards.call(this, response)

    const ritTableCards = (response.timerResponse && util.getCards.call(this, this.parseString(response.timerResponse.dealerCardsRit))) || []
    const nonRitTableCards = (response.timerResponse && util.getCards.call(this, this.parseString(response.timerResponse.dealerCards))) || []
    const staticTableCards = response.spectators && response.spectators.dealerCards ? { cards: [...ritTableCards, ...nonRitTableCards] } : null

    const playerStateChange = response.playerInGame ? { seatId: parseInt(response.tableIndex), status: 0 } : null

    // FIXME: Remove all events below once integrated with poker-table-view model.

    this.emit('game-seat-info', seatInfo)
    this.emit('game-table-info', tableInfo)
    this.emit('game-table-init-data', tableInitData)
    this.emit('game-pot-info', potInfo)
    this.emit('game-waiting-list', waitingList)

    response.spectators && this.emit('game-table-chips', tableChips)
    response.timerResponse && response.spectators && this.emit('game-show-static-back-cards', showStaticBackCards)
    response.spectators && response.spectators.dealerCards && this.emit('game-static-table-cards', staticTableCards)
    dealCardsDetails.seatIndices.length && this.emit('deal-cards', dealCardsDetails)
    response.playerInGame && this.emit('game-player-state-change', playerStateChange)
    response.timerResponse && this.emit('game-show-spinner', timerDetails)
    response.sitOutCheckBox && this.emit('game-sit-out-details', sitOutDetails)
    if (response.winnerResponse) {
      this.emit('game-winner-info', winnerInfo)
      this.emit('game-collect-table-chips', null)
      this.emit('game-winner-balance', winnerBalance)
      this.emit('game-muck-cards', autoMuckCards)
      this.emit('auto-open-cards', openCards)
    }
  }
}

async function init(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'InitRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      messageId: -1,
      sessionId: session.SESSION_ID
    }
  )

  processInitDetails.call(this, response)
}

export default {
  requestMethod: init
}
