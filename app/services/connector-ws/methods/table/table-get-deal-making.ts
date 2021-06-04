import { TableConnector } from '@services'

function processDealMaking(this: TableConnector, response: any, shouldOpenModal?: boolean) {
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

  if (shouldOpenModal || source.buttonType === 2) {
    this.fireAnimationEvent('table-deal-making-list-show', dealMakingInfo)
  } else {
    this.fireAnimationEvent('table-deal-making-list-update', dealMakingInfo)
  }
}

async function getDealMakingData(this: TableConnector, shouldOpenModal?: boolean) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  try {
    const response: any = await this.emitAsync(
      'DealRequest', {
        roomId: this.roomId,
        sessionId: session.SESSION_ID,
      },
    )
    processDealMaking.call(this, response, shouldOpenModal)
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
