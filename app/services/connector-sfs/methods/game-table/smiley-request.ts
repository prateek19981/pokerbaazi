import * as SFS2X from 'sfs2x-api'
import { SMILY_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function smileyRequest(this: RoomHandler, smilyId, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      smilyId: smilyId,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(SMILY_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processSmiley(this: RoomHandler, params) {
  if (!this.parseBool(params.inTheMoney)) {
    const result = { emojiId: null, emojiSeatId: null, showOnAllPlayers: false, gameHandId: null, timestamp: 0 }

    result.emojiId = this.parseInt(params.smilyId)
    result.emojiSeatId = this.parseInt(params.seatId)
    result.gameHandId = this.parseInt(params.gameHandId)  // not coming in response
    result.timestamp = params.timestamp

    this.fireAnimationEvent('table-emoji-show', result)
  }
}

export default {
  requestMethod: smileyRequest,
  responseHandlers: [
    {
      triggerAction: SMILY_REQUEST,
      processMethod: processSmiley,
    },
  ],
}
