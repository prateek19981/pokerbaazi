import { SITOUT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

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
