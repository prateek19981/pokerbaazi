import { TableConnector } from '@services'

function processDealMakingStatus(this: TableConnector, response: any) {
  const source = response.classObj
  const dealMakingInfo: any = { }

  dealMakingInfo.deals = source.deals.map((dealItem) => ({ ...dealItem, isCurrentUser: dealItem.userId === source.userId }))
  dealMakingInfo.dealAccepted = this.parseBool(source.dealAccepted)
  dealMakingInfo.buttonType = this.parseInt(source.buttonType)
  dealMakingInfo.remainingSeconds = this.parseInt(source.remainingSeconds)

  this.fireAnimationEvent('table-deal-making-list-show', dealMakingInfo)
}

async function agreeDealMaking(this: TableConnector, dealAccept) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  try {
    const response: any = await this.emitAsync(
      'DealProcessRequest', {
        roomId: this.roomId,
        dealAccept: this.parseBool(dealAccept),
        sessionId: session.SESSION_ID,
      }
    )
    processDealMakingStatus.call(this, response)
  } catch (err) {
    // Handle Error
  }
}

export default {
  requestMethod: agreeDealMaking,
  responseHandlers: [{
    triggerAction: 'DealProcessResponse',
    processMethod: processDealMakingStatus
  }]
}
