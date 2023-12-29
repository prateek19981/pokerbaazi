import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

type StraddleResponse = {
  straddle:boolean,
  sessionStraddle: boolean,
  initTimeStamp: number
}
/** For showing `Straddle` option on game table at the end of hand */
function processStraddle(this: RoomHandler, response: StraddleResponse) {
  if (!response.sessionStraddle) {
    if (response.straddle) {
      this.fireAnimationEvent('table-hide-straddle-button', response)
    } else {
      this.fireAnimationEvent('table-player-advance-action-hide', {})
      this.fireAnimationEvent('table-show-straddle-button', response)
    }
  }
}

/**
 * Enable/Disable straddle option
 * @param {boolean} straddle - Indicates whether user have opted for straddle or not
 * @param {boolean} sessionStraddle - Indicates whether request is sent from `Straddle` option available in Game table menu or not
 */
async function setStraddle(this: RoomHandler, straddle: boolean, sessionStraddle: boolean = false) {
  const data = {
    isStraddle: this.parseBool(straddle),
    sessionStraddle: this.parseBool(sessionStraddle)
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
