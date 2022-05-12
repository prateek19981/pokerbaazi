import { TOPUP_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'
import { sfsLoginDetails } from '../../sfs-login-details'

function processTopUp(this: RoomHandler, response) {
  const userBalanceDetails = { betChipsInfo: [], timestamp: 0 }

  // const reJoin = { timestamp: null }

  const gameState: any = {}
  gameState.topUpMessage = this.parseString(response.message)
  gameState.isTopUpSuccess = this.parseBool(response.addedChip)
  gameState.balance = this.parseFloat(response.currentTableAmount)
  gameState.isTopUpPending = false
  gameState.gameHandId = this.parseInt(this.gameHandId)
  gameState.timestamp = null
  // Animation Events
  if (this.parseBool(response.addedChip)) {
    const currentSeatId = this.userList.find(user => user.username === sfsLoginDetails.username)?.seatId
    userBalanceDetails.betChipsInfo = [{
      balance: this.parseFloat(response.currentTableAmount),
      seatId: this.parseInt(currentSeatId),
    }]
    userBalanceDetails.timestamp = response.timestamp
    this.fireAnimationEvent('table-player-balance', userBalanceDetails)
    // this.fireAnimationEvent('table-rejoin-hide', reJoin)

    // User was bust out and then user topUp was successful then set the flag bustOutShown to false
    this.setBustOutShown(false)

  }
  this.fireAnimationEvent('table-top-up-show-status', gameState)

}
async function topUpRequest(this: RoomHandler, topupAmount) {
  try {
    const data = {
      topupAmount: topupAmount,
    }
    const response: any = await this.emitAsync(
      TOPUP_REQUEST,
      data,
      this.room._name,
      [{
        triggerAction: TOPUP_REQUEST,
        processMethod: processTopUp,
      }],
      10000,
    )
    return response[TOPUP_REQUEST]
  } catch (err) {
    Logger.error(err)
  }
}

export default {
  requestMethod: topUpRequest,
  responseHandlers: [{
    triggerAction: TOPUP_REQUEST,
    processMethod: processTopUp,
  }],
}
