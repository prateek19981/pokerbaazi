import { TableConnector } from '@services'
import { translate } from '@translate'

const AUTO_HIDE_MESSAGE_TIME = 3000

function processPromotionalMessage(this: TableConnector, response: any) {
  const source = response.classObj
  const messageId = this.parseInt(source.messageId)
  const message = this.parseString(source.messageDesc)
  const gameState: any = { }

  gameState.gameTableMessagesDetails = {
    id: messageId,
    headerLabel: '',
    time: null
  }

  if (messageId === 1) {
    gameState.gameTableMessagesDetails.time = AUTO_HIDE_MESSAGE_TIME
    gameState.gameTableMessagesDetails.hideMessage = true
    gameState.gameTableMessagesDetails.headerLabel = translate(`tableErrorMessages.serverMaintenanceHeader`)
    gameState.gameTableMessagesDetails.message = translate(`tableErrorMessages.serverMaintenanceMessage`)
    gameState.showTableMessages = true

    this.fireAnimationEvent('table-tourney-message-show', gameState)
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'PromotionalMessageResponse',
    processMethod: processPromotionalMessage
  }]
}
