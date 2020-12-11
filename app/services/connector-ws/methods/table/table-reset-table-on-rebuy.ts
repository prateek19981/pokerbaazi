import { TableConnector } from '@services'

function processResetAutoRebuy(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.userDetails) {
    const gameState: any = { }

    for (const user in source.userDetails) {
      const userInfo = source.userDetails[user]
      if (this.parseBool(userInfo.rebuyIn)) {

        gameState.state = 'none'
        gameState.seatId = this.parseInt(userInfo.tableIndex)
        gameState.timestamp = source.timestamp

        this.fireAnimationEvent('table-player-badge-status', gameState)
      }
    }
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'ResetRebuyAutoButtonResponse',
    processMethod: processResetAutoRebuy
  }]
}
