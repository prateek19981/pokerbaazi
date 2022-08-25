import { DEALER_CHAT } from '../dummy-connector-methods'
import { DummyRoomHandler } from '../../connector'

function processDealerChat(this: DummyRoomHandler, response) {
  if (response.dealerMessage && response.dealerMessage.includes('New Hand')) {
    const handId = { timestamp: null, message: '', fromInit: true }
    handId.message = response.dealerMessage.trim()
    this.fireAnimationEvent('table-zoom-update-hand-id', handId)
  }
}

export default {
  responseHandlers: [
    {
      triggerAction: DEALER_CHAT,
      processMethod: processDealerChat,
    },
  ],
}
