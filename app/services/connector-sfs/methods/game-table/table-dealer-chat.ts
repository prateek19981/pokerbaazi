import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

function processDealerChat(this: RoomHandler, response) {
  if (response.dealerMessage && response.dealerMessage.includes('New Hand')) {
    const handId = { timestamp: null, message: '', fromInit: true }
    handId.message = response.dealerMessage.trim()
    this.fireAnimationEvent('table-zoom-update-hand-id', handId)
  }
}

export default {
  responseHandlers: [
    {
      triggerAction: TABLE_EVENT.DEALER_CHAT,
      processMethod: processDealerChat,
    },
  ],
}
