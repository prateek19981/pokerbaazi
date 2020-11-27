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
    if (isCurrentUser) {
      result.userState = result.state
    }

    result.timestamp = source.timestamp
    this.fireEvent('table-user-disconnect', result)

  } else {
    if (this.parseInt(source.status) === 3) {
      result.state = 'sitOut'
      if (isCurrentUser) {
        result.userState = result.state
        result.userInGame = false
      }
    } else {
      result.state = 'none'
      if (isCurrentUser) {
        result.userState = result.state
      }
    }

    result.timestamp = source.timestamp
    this.fireEvent('table-user-sit-out', result)
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'StateChangeResponse',
    processMethod: processPlayerStateChange
  }]
}
