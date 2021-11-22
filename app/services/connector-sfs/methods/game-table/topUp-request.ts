import * as SFS2X from 'sfs2x-api'
import { TOPUP_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function topUpRequest(this: RoomHandler, topupAmount, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      topupAmount: topupAmount,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(TOPUP_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processTopUp(this: RoomHandler, response) {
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
    userBalanceDetails.betChipsInfo = [{
      balance: this.parseFloat(response.currentTableAmount),
      seatId: this.parseInt(response.tableIndex),
    }]
    userBalanceDetails.timestamp = response.timestamp
    this.fireAnimationEvent('table-player-balance', userBalanceDetails)
  }
  this.fireAnimationEvent('table-top-up-show-status', gameState)

}

export default {
  requestMethod: topUpRequest,
  responseHandlers: [{
    triggerAction: TOPUP_REQUEST,
    processMethod: processTopUp,
  }],
}
