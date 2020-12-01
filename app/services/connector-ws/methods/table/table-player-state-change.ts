import { TableConnector } from '@services'

function processPlayerStateChange(this: TableConnector, response: any) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const result: any = { seatId: null, state: null, timestamp: 0 }

  result.seatId = this.parseInt(source.tableIndex)
  const isCurrentUser = this.parseInt(source.userId) === session.USER_ID

  if (this.parseInt(source.status) === 2) {

    result.state = 'disconnected'

    // if (isCurrentUser) {
    //   result.userState = result.state
    // }

    result.timestamp = source.timestamp

    this.fireDataEvent('table-user-disconnect', result)

    // Animation events

    this.fireAnimationEvent('table-player-image-status', result)
    this.fireAnimationEvent('table-player-badge-status', result)

  } else {
    if (this.parseInt(source.status) === 3) {

      result.state = 'sitOut'

      if (isCurrentUser) {
        // result.userState = result.state
        result.isSitOut = true
        result.userInGame = this.isTourney
      }

    } else {

      result.state = 'none'
      // if (isCurrentUser) {
      //   result.userState = result.state
      // }

    }

    result.timestamp = source.timestamp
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
