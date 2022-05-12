import { STRADDLE_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'

function processStraddle(this: RoomHandler, response) {
  return response
}

async function setStraddle(this:RoomHandler, straddle) {
  try {
    const data = {
      isStraddle: this.parseBool(straddle),
    }
    const response: any = await this.emitAsync(
      STRADDLE_REQUEST, data, this.room._name, [{
        triggerAction: STRADDLE_REQUEST,
        processMethod: processStraddle,
      }],
      10000,
    )
    return response[STRADDLE_REQUEST]
  } catch (err) {
    Logger.error(err)
  }
}

export default {
  requestMethod: setStraddle,
}
