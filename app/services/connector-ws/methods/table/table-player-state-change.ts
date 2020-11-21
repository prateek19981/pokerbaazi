import { TableConnector } from '@services'

// function getUserState(this: TableConnector, status: number) {
//   if (status === 2) return 'disconnected'
//   else if (status === 3) return 'sitOut'
//   else return 'none'
// }

function processPlayerStateChange(this: TableConnector, response: any) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const result: any = { seatId: null, state: null, timestamp: 0 }

  result.seatId = this.parseInt(source.tableIndex)

  if (this.parseInt(source.status) === 2) {
    result.state = 'disconnected'
    result.userState = 'disconnected'
    result.timestamp = source.timestamp

    this.fireEvent('table-user-disconnect', result)

  } else {

    const state = this.parseInt(source.status) === 3 ? 'sitOut' : 'none'
    result.state = state

    if (this.parseInt(source.userId) === session.USER_ID) {
      result.userState = state
      result.userInGame = false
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
