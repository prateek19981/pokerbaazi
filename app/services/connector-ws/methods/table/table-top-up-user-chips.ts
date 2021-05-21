import { TableConnector } from '../../connector'
import { translate } from '../../../../i18n'

let topUpResponseReceived = false

function processTopUpDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { topUpMessage: null, timestamp: 0 }

  if (!topUpResponseReceived) {
    result.topUpMessage = translate('tableErrorMessages.topUpPending')
    result.timestamp = null

    // Animation Event
    this.fireAnimationEvent('table-top-up-show-status', result)
  }
}

function processAutoTopUpDetails(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const userBalanceDetails = { betChipsInfo: [], timestamp: 0 }

  topUpResponseReceived = true

  if (this.parseInt(source.userId) === session.USER_ID) {
    const gameState: any = { }

    gameState.topUpMessage = this.parseString(source.message)
    gameState.isTopUpSuccess = this.parseBool(source.topupLoad)
    gameState.balance = this.parseFloat(source.currentTableAmount)
    gameState.isTopUpPending = false
    gameState.gameHandId = this.parseInt(source.playGroupId)
    gameState.timestamp = null

    // Animation Events
    if (this.parseBool(source.topupLoad) && this.parseInt(source.tableIndex) >= 0) {
      userBalanceDetails.betChipsInfo = [{ balance: this.parseFloat(source.currentTableAmount), seatId: this.parseInt(source.tableIndex) }]
      userBalanceDetails.timestamp = source.timestamp

      this.fireAnimationEvent('table-player-balance', userBalanceDetails)
    }

    this.fireAnimationEvent('table-top-up-show-status', gameState)
  }
}

async function topUpUserChips(this: TableConnector, topUpAmount) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  topUpResponseReceived = false

  try {
    const response: any = await this.emitAsync(
      'TopupRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        topupAmount: topUpAmount,
        sessionId: session.SESSION_ID,
      },
    )

    processTopUpDetails.call(this, response)
  } catch {
    // Handle Error
  }
}

export default {
  requestMethod: topUpUserChips,
  responseHandlers: [{
    triggerAction: 'TopupResponse',
    processMethod: processAutoTopUpDetails
  }]
}
