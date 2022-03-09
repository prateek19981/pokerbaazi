import * as SFS2X from 'sfs2x-api'
import { SMILY_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function sendEmoji(this: RoomHandler, smilyId) {
  try {
    const roomObject = this.sfs.getRoomByName(this.room._name)
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      smilyId: smilyId,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(SMILY_REQUEST, data, roomObject))
  } catch (err) {
    console.error(err)
  }
}

async function processSendEmoji(this: RoomHandler, params) {
  if (!this.parseBool(params.inTheMoney)) {
    const result = { emojiId: null, emojiSeatId: null, showOnAllPlayers: false, gameHandId: null, timestamp: 0 }

    result.emojiId = this.parseInt(params.smilyId)
    result.emojiSeatId = this.parseInt(params.seatId) - 1
    result.gameHandId = this.parseInt(this.gameHandId)
    result.timestamp = params.timestamp

    this.fireAnimationEvent('table-emoji-show', result)
  }
}

export default {
  requestMethod: sendEmoji,
  responseHandlers: [
    {
      triggerAction: SMILY_REQUEST,
      processMethod: processSendEmoji,
    },
  ],
}
