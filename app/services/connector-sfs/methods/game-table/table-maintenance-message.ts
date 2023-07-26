import { SfsConnector } from '../../connector'
import { TABLE_EVENT } from '../sfs-connector-methods'
import { translate } from '@translate'

const AUTO_HIDE_MESSAGE_TIME = 3000

async function processTableMaintenanceMessage(this: SfsConnector, response) {
  const messageId = this.parseInt(response.messageID)
  const maintenanceData: any = { }
  const gameMessage = {
    messageID: 0,
    message: '',
    isShowMessage: false
  }

  maintenanceData.gameTableMessagesDetails = {
    id: messageId,
    headerLabel: '',
    time: null
  }

  if (messageId === 5) {
    maintenanceData.gameTableMessagesDetails.time = AUTO_HIDE_MESSAGE_TIME
    maintenanceData.gameTableMessagesDetails.hideMessage = true
    maintenanceData.gameTableMessagesDetails.headerLabel = translate(`pokerTable.serverMaintenanceHeader`)
    maintenanceData.gameTableMessagesDetails.message = response.message
    maintenanceData.showTableMessages = true

    this.fireAnimationEvent('table-maintenance-message-show', maintenanceData)
  } else if (messageId === 6) {
    gameMessage.isShowMessage = response.isShowMessage
    gameMessage.messageID = response?.messageID
    gameMessage.message = response?.message

    if (gameMessage.isShowMessage) {
      this.fireAnimationEvent('table-game-message-show', gameMessage)
    } else {
      this.fireAnimationEvent('table-game-message-hide', gameMessage)
    }
  }
}

export default {
  responseHandlers: [{
    triggerAction: TABLE_EVENT.MESSAGE,
    processMethod: processTableMaintenanceMessage,
  }]
}
