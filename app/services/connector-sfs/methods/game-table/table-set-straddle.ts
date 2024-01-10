import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

function processStraddle(this: RoomHandler, response: { straddle?: any, timestamp?: any, gameHandId?: any }) {
  // Server is sending params as null for showing Straddle option
  // this check is for timestamp key as it will be the only key
  // once the event get processed in handleExtensionResponse
  // TODO - Ask server to send a key for showing straddle option instead of null

  const hideState: any = {}
  hideState.gameHandId = this.parseInt(response.gameHandId)
  hideState.timestamp = response.timestamp || null

  if (response.straddle) {
    this.fireAnimationEvent('table-hide-straddle-button', response)
  } else if (Object.keys(response).length) {
    this.fireAnimationEvent('table-player-advance-action-hide', hideState)
    this.fireAnimationEvent('table-show-straddle-button', response)
  }
}

async function setStraddle(this: RoomHandler, straddle: any) {
  const data = {
    isStraddle: this.parseBool(straddle),
  }
  this.sendExtensionRequest(TABLE_EVENT.STRADDLE, data, this.room)
}

export default {
  requestMethod: setStraddle,
  responseHandlers: [
    {
      triggerAction: TABLE_EVENT.STRADDLE,
      processMethod: processStraddle,
    },
  ],
}
