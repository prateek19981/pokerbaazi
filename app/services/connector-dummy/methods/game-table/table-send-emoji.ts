import { SMILY_REQUEST } from '../dummy-connector-methods'
import { DummyRoomHandler } from '../../connector'

async function processSendEmoji(this: DummyRoomHandler, params) {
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
  responseHandlers: [
    {
      triggerAction: SMILY_REQUEST,
      processMethod: processSendEmoji,
    },
  ],
}
