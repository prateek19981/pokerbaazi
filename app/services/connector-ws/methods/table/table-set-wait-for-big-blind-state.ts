import { TableConnector } from '../../connector'

function getPlayerState(this: TableConnector, response: any) {
  // Server send us unnecessary WaitBBStateResponse response.
  const source = response.classObj
  const result: any = { }

  result.seatId = this.parseInt(source.tableIndex)
  result.status = this.parseInt(source.status) ? -2 : 1
  result.timestamp = source.timestamp

  return result
}

function processWaitBBState(this: TableConnector, response: any) {
  const result: any = { }

  result.userState = getPlayerState.call(this, response)
  result.timestamp = this.parseInt(response.classObj.timestamp)

  // this.fireEvent('table-player-state-change', result)
}

function processAutoWaitBBState(this: TableConnector, response: any) {
  const result: any = { }

  result.userState = getPlayerState.call(this, response)
  result.timestamp = this.parseInt(response.classObj.timestamp)

  // this.fireEvent('table-auto-player-state-change', result)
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
    processMethod: processAutoWaitBBState
  }]
}
