import { DEALER_CHAT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

function processDealerChat(this:RoomHandler, response) {
  if (response.dealerMessage && response.dealerMessage.includes('New Hand')) {
    this.setGameStarted(true)
  }
}

export default {
  responseHandlers: [{
    triggerAction: DEALER_CHAT,
    processMethod: processDealerChat
  }]
}
