import { SfsConnector } from '../../connector'
import { TABLE_EVENT } from '../sfs-connector-methods'
import { GAME_MESSAGES } from '@constants'
import { GameMessageInterface } from '../../constants'

async function processTableMessage(this: SfsConnector, response) {
  const messageId = this.parseInt(response.messageID)
  const gameMessage: GameMessageInterface = {
    id: GAME_MESSAGES.UNKNOWN,
    message: '',
  }

  if (messageId === GAME_MESSAGES.SERVER_MAINTENANCE) {
    this.fireAnimationEvent('table-maintenance-message-show', { message: response.message })
  } else if (messageId === GAME_MESSAGES.EV_CHOP) {
    const isShowMessage = response.isShowMessage
    gameMessage.id = response?.messageID
    gameMessage.message = response?.message

    if (isShowMessage) {
      this.fireAnimationEvent('table-game-message-show', gameMessage)
    } else {
      this.fireAnimationEvent('table-game-message-hide', gameMessage)
    }
  }
}

export default {
  responseHandlers: [{
    triggerAction: TABLE_EVENT.MESSAGE,
    processMethod: processTableMessage,
  }]
}
