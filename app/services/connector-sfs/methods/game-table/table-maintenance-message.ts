import { SfsConnector } from '../../connector'
import { TABLE_MAINTENANCE_MESSAGE } from '../sfs-connector-methods'
import { translate } from '@translate'

const AUTO_HIDE_MESSAGE_TIME = 3000

async function processTableMaintenanceMessage(this: SfsConnector, response) {
  const messageId = this.parseInt(response.messageID)
  const maintenanceData: any = { }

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
  }
}

export default {
  responseHandlers: [{
    triggerAction: TABLE_MAINTENANCE_MESSAGE,
    processMethod: processTableMaintenanceMessage,
  }]
}
