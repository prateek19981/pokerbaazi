import { TableConnector } from '@services'

function processPlayerStateChange(this: TableConnector, response: any) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const result: any = { }

  result.seatId = this.parseInt(source.tableIndex)
  const isCurrentUser = this.parseInt(source.userId) === session.USER_ID

  if (this.parseInt(source.status) === 2) {

    result.status = 'disconnected'
    result.timestamp = source.timestamp

    // Data event
    // this.fireDataEvent('table-user-disconnect', result)

    // Animation events
    this.fireAnimationEvent('table-player-image-status', result)
    // this.fireAnimationEvent('table-player-badge-status', result)

  } else {
    if (this.parseInt(source.status) === 3) {

      result.status = 'sitOut'

      if (isCurrentUser) {
        result.isSitOut = true
        result.userInGame = this.isTourney
      }

    } else {
      result.status = 'none'
    }

    result.timestamp = source.timestamp

    // Data event
    this.fireDataEvent('table-user-sit-out', result)

    // Animation events
    this.fireAnimationEvent('table-player-image-status', result)
    this.fireAnimationEvent('table-player-badge-status', result)

  }
}

export default {
  responseHandlers: [{
    triggerAction: 'StateChangeResponse',
    processMethod: processPlayerStateChange
  }]
}
