import { TableConnector } from '../../connector'

// Server send us unnecessary WaitBBStateResponse response.

function getUserStateInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { userState: { seatId: null, status: null }, timestamp: 0 }

  result.userState.seatId = this.parseInt(source.tableIndex)
  result.userState.status = this.parseInt(source.status) ? 'none' : 'WaitingForBB'
  result.timestamp = source.timestamp

  return result
}

function processWaitBBState(this: TableConnector, response: any) {
  const userState = getUserStateInfo.call(this, response)

  this.fireEvent('table-wait-for-bb', userState)
}

async function setWaitForBigBlindState(this: TableConnector, status, seatId) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'WaitBBStateRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      tableIndex: seatId,
      status: status ? 1 : 0,
      autoPostBBCheckBox: true,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'WaitBBStateResponse',
      processMethod: processWaitBBState
    }]
  )
}

export default {
  requestMethod: setWaitForBigBlindState,
  responseHandlers: [{
    triggerAction: 'WaitBBStateResponse',
    processMethod: processWaitBBState
  }]
}
