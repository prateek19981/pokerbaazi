import { SITOUT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { sfsLoginDetails } from '../../sfs-login-details'

function getUserStatusInfo(this: RoomHandler, params: any) {
  const result = {
    seatId: null,
    status: 'none',
    gameHandId: null,
    timestamp: 0,
  }
  const currentUserSeatId = this.userList.find(user => user.username === sfsLoginDetails.username)

  result.seatId = currentUserSeatId.seatId
  result.status = 'none'
  result.gameHandId = this.parseInt(this.gameHandId)
  result.timestamp = params.timestamp

  return result
}

async function sitOutRequest(this: RoomHandler, doSitOut, sitOutType) {
  const params = { doSitOut, sitOutType }
  this.sendExtensionRequest(SITOUT_REQUEST, params, this.room)
}

async function processSitOut(this: RoomHandler, params) {
  const gameState = {
    sitOutNextHand: this.parseBool(params.sitOutMap.sitOutNextHand),
    timestamp: null
  }

  this.fireDataEvent('table-sitout-state-update', gameState)
}

export default {
  requestMethod: sitOutRequest,
  responseHandlers: [
    {
      triggerAction: SITOUT_REQUEST,
      processMethod: processSitOut,
    },
  ],
}
