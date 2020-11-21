import { TableConnector } from '@services'

function getUserState(this: TableConnector, status: number) {
  if (status === 2) return 'disconnected'
  else if (status === 3) return 'sitOut'
  else return 'none'
}

function processPlayerStateChange(this: TableConnector, response: any) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const result: any = { seatId: null, state: null, timestamp: 0 }

  const userState = getUserState.call(this, this.parseInt(source.status))

  result.seatId = this.parseInt(source.tableIndex)
  result.state = userState
  result.timestamp = source.timestamp

  if (this.parseInt(source.userId) === session.USER_ID) {
    result.userState = 'sitOut'
    result.userInGame = false
  }
  this.fireEvent('table-user-sit-out', result)
}

export default {
  responseHandlers: [{
    triggerAction: 'StateChangeResponse',
    processMethod: processPlayerStateChange
  }]
}
