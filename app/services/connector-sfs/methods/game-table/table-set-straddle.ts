import * as SFS2X from 'sfs2x-api'
import { STRADDLE_REQUEST, TOPUP_LOAD_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

function processStraddle(this: RoomHandler, response) {
  return response
}

async function setStraddle(this:RoomHandler, straddle) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      isStraddle: this.parseBool(straddle),
    })
    data.putUtfString('data', params)
    const response: any = await this.emitAsync(
      TOPUP_LOAD_REQUEST, data, [{
        triggerAction: STRADDLE_REQUEST,
        processMethod: processStraddle,
      }],
      10000,
    )
    return response[STRADDLE_REQUEST]
  } catch (err) {
    console.error(err)
  }
}

export default {
  requestMethod: setStraddle,
}
