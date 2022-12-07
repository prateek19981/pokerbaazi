import { ZOOM_LOBBY_TOPUP_REQUEST, TOPUP_REQUEST } from '../dummy-connector-methods'
import { DummyRoomHandler } from '../../connector'

function processTopUp(this: DummyRoomHandler, response) {
  const userBalanceDetails = { betChipsInfo: [], timestamp: 0 }

  const gameState: any = {}
  gameState.topUpMessage = this.parseString(response.message)
  gameState.isTopUpSuccess = this.parseBool(response.addedChip)
  gameState.balance = this.parseFloat(response.currentTableAmount)
  gameState.isTopUpPending = false
  gameState.gameHandId = this.parseInt(this.gameHandId)
  gameState.timestamp = null
  // Animation Events
  if (this.parseBool(response.addedChip)) {
    const currentSeatId = this.userList.find(user => user.username === this.currentUser)?.seatId
    userBalanceDetails.betChipsInfo = [{
      balance: this.parseFloat(response.currentTableAmount),
      seatId: this.parseInt(currentSeatId),
    }]
    userBalanceDetails.timestamp = response.timestamp
    this.fireAnimationEvent('table-player-balance', userBalanceDetails)
  }
  this.fireAnimationEvent('table-top-up-show-status', gameState)

}

export default {
  responseHandlers: [{
    triggerAction: ZOOM_LOBBY_TOPUP_REQUEST,
    processMethod: processTopUp,
  }, {
    triggerAction: TOPUP_REQUEST,
    processMethod: processTopUp,
  }],
}
