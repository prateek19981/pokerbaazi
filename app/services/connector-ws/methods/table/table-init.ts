import { TableConnector } from '../../connector'
import * as util from '../../utils'

function processInitDetails(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  // Here we can have two animations, spinner and winner animations.

  if (response) {
    data.allSeatsInfo = util.getSeatInfo.call(this, response)
    data.tableInitData = util.getTableInitData.call(this, response)
    data.potInfo = util.getPotInfo.call(this, response)
    data.waitingList = util.getWaitingList.call(this, response)
    data.tableChips = util.getTableChips.call(this, response)
    data.sitOutOptions = util.getSitOutDetails.call(this, response)
    data.dealCardsDetails = util.getDealCards.call(this, response)
    data.timerDetails = util.getRemainingTimeInit.call(this, response)
    data.showStaticBackCards = util.getStaticBackCards.call(this, response)
    data.winnerInfo = util.getWinnerDetails.call(this, response)
    data.winnerBalance = util.getWinnerBalance.call(this, response)
    // data.autoMuckCards = util.getAutoMuckCards.call(this, response)
    data.openCards = util.getOpenCards.call(this, response)
    // data.flopValue = util.flopValueHandler.call(this, response) // FIXME: Add flopValue in init.
    // data.playerStateChange = response.playerInGame ? { seatId: parseInt(response.tableIndex), status: 0 } : {}

    const ritTableCards = (response.timerResponse && util.getCards.call(this, this.parseString(response.timerResponse.dealerCardsRit))) || []
    const nonRitTableCards = (response.timerResponse && util.getCards.call(this, this.parseString(response.timerResponse.dealerCards))) || []
    data.staticTableCards = response.spectators && response.spectators.dealerCards ? { cards: [...ritTableCards, ...nonRitTableCards] } : { cards: [] }
    data.timestamp = this.parseInt(response.timestamp)
  }

  this.fireEvent('table-init', data)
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
