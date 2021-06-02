import { TableConnector } from '@services'

function processDealMaking(this: TableConnector, response: any) {
  const source = response.classObj
  const dealMakingInfo: any = { }

  dealMakingInfo.deals = source.deals.map((dealItem) => ({ ...dealItem, isCurrentUser: dealItem.userId === source.userId }))
  dealMakingInfo.dealAccepted = this.parseBool(source.dealAccepted)
  dealMakingInfo.buttonType = this.parseInt(source.buttonType)

  this.fireAnimationEvent('table-deal-making-list-show', dealMakingInfo)
}

async function getDealMakingData(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  try {
    const response: any = await this.emitAsync(
      'DealRequest', {
        roomId: this.roomId,
        sessionId: session.SESSION_ID,
      },
    )
    processDealMaking.call(this, response)
  } catch (err) {
    // Handle Error
  }
}

export default {
  requestMethod: getDealMakingData,
  responseHandlers: [{
    triggerAction: 'DealResponse',
    processMethod: processDealMaking
  }]
}
