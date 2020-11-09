import { TableConnector } from '../../connector'
import * as util from '../../utils'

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

    // FIXME: Add MST update in JSON-Patch format
    // FIXME: Add missing fields to PokerTbaleView model

    // this.fireEvent('game-table-init', {
    //   seatInfo,
    //   tableInfo,
    //   tableInitData,
    //   potInfo,
    //   waitingList,
    //   tableChips,
    //   sitOutDetails,
    //   dealCardsDetails,
    //   timerDetails,
    //   showStaticBackCards,
    //   winnerInfo,
    //   winnerBalance,
    //   autoMuckCards,
    //   openCards,
    //   ritTableCards,
    //   nonRitTableCards,
    //   staticTableCards,
    //   playerStateChange,
    // })

    // this.fireEvent('game-seat-info', seatInfo)
    // this.fireEvent('game-table-info', tableInfo)
    // this.fireEvent('game-table-init-data', tableInitData)
    // this.fireEvent('game-pot-info', potInfo)
    // this.fireEvent('game-waiting-list', waitingList)
    //
    // response.spectators && this.fireEvent('game-table-chips', tableChips)
    // response.timerResponse && response.spectators && this.fireEvent('game-show-static-back-cards', showStaticBackCards)
    // response.spectators && response.spectators.dealerCards && this.fireEvent('game-static-table-cards', staticTableCards)
    // dealCardsDetails.seatIndices.length && this.fireEvent('deal-cards', dealCardsDetails)
    // response.playerInGame && this.fireEvent('game-player-state-change', playerStateChange)
    // response.timerResponse && this.fireEvent('game-show-spinner', timerDetails)
    // response.sitOutCheckBox && this.fireEvent('game-sit-out-details', sitOutDetails)
    //
    // if (response.winnerResponse) {
    //   this.fireEvent('game-winner-info', winnerInfo)
    //   this.fireEvent('game-collect-table-chips', null)
    //   this.fireEvent('game-winner-balance', winnerBalance)
    //   this.fireEvent('game-muck-cards', autoMuckCards)
    //   this.fireEvent('auto-open-cards', openCards)
    // }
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
