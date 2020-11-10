import { TableConnector } from '../../connector'
import * as util from '../../utils'

function processInitDetails(this: TableConnector, response) {

  if (response) {

    const seatInfo = util.getSeatInfo.call(this, response)
    const tableInitData = util.getTableInitData.call(this, response)
    const potInfo = util.getPotInfo.call(this, response)
    const waitingList = util.getWaitingList.call(this, response)
    const tableChips = util.getTableChips.call(this, response)
    const sitOutDetails = util.getSitOutDetails.call(this, response)
    const dealCardsDetails = util.getDealCards.call(this, response)
    const timerDetails = util.getRemainingTimeInit.call(this, response)
    const showStaticBackCards = util.getStaticBackCards.call(this, response)
    const winnerInfo = util.getWinnerDetails.call(this, response)
    const winnerBalance = util.getWinnerBalance.call(this, response)
    const autoMuckCards = util.getAutoMuckCards.call(this, response)
    const openCards = util.getOpenCards.call(this, response)

    const ritTableCards = (response.timerResponse && util.getCards.call(this, this.parseString(response.timerResponse.dealerCardsRit))) || []
    const nonRitTableCards = (response.timerResponse && util.getCards.call(this, this.parseString(response.timerResponse.dealerCards))) || []
    const staticTableCards = response.spectators && response.spectators.dealerCards ? { cards: [...ritTableCards, ...nonRitTableCards] } : { cards: [] }
    const playerStateChange = response.playerInGame ? { seatId: parseInt(response.tableIndex), status: 0 } : {}

    this.fireEvent('table-init', {
      seatInfo,
      tableInitData,
      potInfo,
      waitingList,
      tableChips,
      sitOutDetails,
      dealCardsDetails,
      timerDetails,
      showStaticBackCards,
      winnerInfo,
      winnerBalance,
      openCards,
      ritTableCards,
      nonRitTableCards,
      staticTableCards,
      playerStateChange,
    })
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

  processInitDetails.call(this, response.classObj)
}

export default {
  requestMethod: init
}
