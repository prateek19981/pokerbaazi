import { SITOUT_REQUEST } from '../dummy-connector-methods'
import { DummyRoomHandler } from '../../connector'

async function processSitOut(this: DummyRoomHandler, params) {
  const gameState = {
    sitOutNextHand: this.parseBool(params.sitOutMap.sitOutNextHand),
    timestamp: null
  }

  this.fireDataEvent('table-sitout-state-update', gameState)
}

export default {
  responseHandlers: [
    {
      triggerAction: SITOUT_REQUEST,
      processMethod: processSitOut,
    },
  ],
}
