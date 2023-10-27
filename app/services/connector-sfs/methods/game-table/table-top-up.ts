import { TABLE_EVENT, ZOOM_LOBBY_EVENT } from '../sfs-connector-methods'
import { RoomHandler, SfsConnector } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'
import { sfsLoginDetails } from '../../sfs-login-details'
import { GAME_TYPE } from '@constants'

function processTopUp(this: RoomHandler | SfsConnector, response) {
  const userBalanceDetails = { betChipsInfo: [], timestamp: 0 }

  const gameState: any = {}
  gameState.topUpMessage = this.parseString(response.message)
  gameState.isTopUpSuccess = this.parseBool(response.addedChip)
  gameState.balance = this.parseFloat(response.currentTableAmount)
  gameState.isTopUpPending = false
  gameState.gameHandId = this.parseInt((this as RoomHandler).gameHandId)
  gameState.timestamp = null
  // Animation Events
  if (this.parseBool(response.addedChip) && (this as RoomHandler).userList) {
    const currentSeatId = (this as RoomHandler).userList.find(user => user.username === sfsLoginDetails.username)?.seatId
    userBalanceDetails.betChipsInfo = [{
      balance: this.parseFloat(response.currentTableAmount),
      seatId: this.parseInt(currentSeatId),
    }]
    userBalanceDetails.timestamp = response.timestamp
    this.fireAnimationEvent('table-player-balance', userBalanceDetails)
  }

  if (
    (
      (this as RoomHandler).roomProperties?.gameType !== GAME_TYPE.All_IN_OR_FOLD &&
      String(gameState.topUpMessage).toLowerCase() !== 'topup pending'
    ) || response.id
  ) {
    this.fireAnimationEvent('table-top-up-show-status', gameState)
  }

}
async function topUpRequest(this: RoomHandler, topupAmount, uniquePlayerId, roomName) {
  try {
    const data = {
      topupAmount,
      ...(uniquePlayerId && { id: uniquePlayerId })
    }
    const eventName = uniquePlayerId ? ZOOM_LOBBY_EVENT.TOP_UP : TABLE_EVENT.TOP_UP
    const response: any = await this.emitAsync(
      eventName,
      data,
      roomName,
      [
        {
          triggerAction: eventName,
          processMethod: processTopUp,
        }
      ],
      10000,
    )
    return response[eventName]
  } catch (err) {
    Logger.error(err)
  }
}

export default {
  requestMethod: topUpRequest,
  responseHandlers: [{
    triggerAction: ZOOM_LOBBY_EVENT.TOP_UP,
    processMethod: processTopUp,
  }, {
    triggerAction: TABLE_EVENT.TOP_UP,
    processMethod: processTopUp,
  }],
}
