import { TableConnector } from '@services'

function processResetAutoRebuy(this: TableConnector, response: any) {
  const source = response.classObj

  const hideState = {
    gameHandId: this.parseInt(source.playGroupId),
    timestamp: null
  }

  if (source.userDetails) {
    const playerBadgeDetails = { status: 'none', seatId: null, timestamp: 0 }

    for (const user in source.userDetails) {
      const userInfo = source.userDetails[user]
      if (this.parseBool(userInfo.rebuyIn)) {

        playerBadgeDetails.status = 'none'
        playerBadgeDetails.seatId = this.parseInt(userInfo.tableIndex)
        playerBadgeDetails.timestamp = source.timestamp

        this.fireAnimationEvent('table-player-status', playerBadgeDetails)
      }
    }
  }

  this.fireAnimationEvent('table-tourney-message-hide', hideState)
}

export default {
  responseHandlers: [{
    triggerAction: 'ResetRebuyAutoButtonResponse',
    processMethod: processResetAutoRebuy
  }]
}
