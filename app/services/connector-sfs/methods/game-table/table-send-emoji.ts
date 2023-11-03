import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function sendEmoji(this: RoomHandler, smilyId) {
  const roomObject = this.sfs?.getRoomByName(this.room.name)
  const params = { smilyId }
  this.sendExtensionRequest(TABLE_EVENT.EMOJI, params, roomObject)
}

async function processSendEmoji(this: RoomHandler, params) {
  if (!this.parseBool(params.inTheMoney)) {
    const result = { emojiId: null, emojiSeatId: null, showOnAllPlayers: false, gameHandId: null, timestamp: 0 }

    result.emojiId = this.parseInt(params.smilyId)
    result.emojiSeatId = this.parseInt(params.seatId) - 1
    result.gameHandId = this.parseInt(params.gameHandId)
    result.timestamp = params.timestamp

    const emojiFiredUserIndex = this.userList?.findIndex((item) => item.seatId === result.emojiSeatId)

    if (emojiFiredUserIndex !== -1) {
      this.fireAnimationEvent('table-emoji-show', result)
    }
  }
}

export default {
  requestMethod: sendEmoji,
  responseHandlers: [
    {
      triggerAction: TABLE_EVENT.EMOJI,
      processMethod: processSendEmoji,
    },
  ],
}
