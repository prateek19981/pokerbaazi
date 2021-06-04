import { TableConnector } from '@services'

function processDealMakingStatus(this: TableConnector, response: any) {
  const source = response.classObj
  const dealMakingInfo: any = { }

  dealMakingInfo.deals = source.deals.map((dealItem) => ({
    isCurrentUser: dealItem.userId === source.userId,
    icm: this.parseInt(dealItem.icm),
    chips: this.parseInt(dealItem.chips),
    payout: this.parseInt(dealItem.payout),
    rank: this.parseInt(dealItem.rank),
    dealStatus: this.parseBool(dealItem.dealStatus),
    userName: this.parseString(dealItem.userName),
    userId: this.parseInt(dealItem.userId)
  }))
  dealMakingInfo.deals.sort((a, b) => a.rank > b.rank ? 1 : -1)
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
