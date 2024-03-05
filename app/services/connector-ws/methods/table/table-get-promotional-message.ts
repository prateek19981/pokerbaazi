import { TableConnector } from '@services'
import { TOURNEY_MESSAGES } from '@constants'

function processPromotionalMessage(this: TableConnector, response: any) {
  const source = response.classObj
  const messageId = this.parseInt(source.messageId)
  if (messageId === TOURNEY_MESSAGES.SERVER_MAINTENANCE) {
    this.fireAnimationEvent('table-maintenance-message-show', {})
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'PromotionalMessageResponse',
    processMethod: processPromotionalMessage
  }]
}
