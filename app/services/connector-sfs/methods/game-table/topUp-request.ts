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
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(TOPUP_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processTopUp(this: RoomHandler, params) {
  const source = params.classObj
  const userBalanceDetails = { betChipsInfo: [], timestamp: 0 }
  // const lobbyConnector = this.getLobbyConnector()
  // const session = lobbyConnector.getSession()
  // if (this.parseInt(source.userId) === session.USER_ID) {
  const gameState: any = {}
  gameState.topUpMessage = this.parseString(source.message)
  gameState.isTopUpSuccess = this.parseBool(source.topupLoad)
  gameState.balance = this.parseFloat(source.currentTableAmount)
  gameState.isTopUpPending = false
  gameState.gameHandId = this.parseInt(source.playGroupId)
  gameState.timestamp = null
  // Animation Events
  if (this.parseBool(source.topupLoad) && this.parseInt(source.tableIndex) >= 0) {
    userBalanceDetails.betChipsInfo = [{
      balance: this.parseFloat(source.currentTableAmount),
      seatId: this.parseInt(source.tableIndex),
    }]
    userBalanceDetails.timestamp = source.timestamp
    this.fireAnimationEvent('table-player-balance', userBalanceDetails)
  }
  this.fireAnimationEvent('table-top-up-show-status', gameState)
  // }
}

export default {
  requestMethod: topUpRequest,
  responseHandlers: [{
    triggerAction: TOPUP_REQUEST,
    processMethod: processTopUp,
  }],
}
