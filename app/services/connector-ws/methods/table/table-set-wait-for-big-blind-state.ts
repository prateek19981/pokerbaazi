import { TableConnector } from '../../connector'

// function getBlindState(this: TableConnector, response) {
//   const data: any = { timestamp: 0 }
//
//   if (response) {
//     data.autoPostBB = response.status === 1
//     data.showAutoPostBB = response.gameResponse
//   }
//
//   return data
// }

function getPlayerState(this: TableConnector, response) {
  // We set status = -2 because it will result in no badge on UI.
  // Server send us unnecessary WaitBBStateResponse response.
  const data: any = { timestamp: 0 }

  if (response) {
    data.seatId = this.parseInt(data.tableIndex)
    data.status = this.parseInt(response.status) ? -2 : 1
  }
  return data
}

function processWaitBBState(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'table-auto' : 'table'
  // this.fireEvent(`${eventType}-autoPostBB`, getBlindState.call(this, response))
  this.fireEvent(`${eventType}-player-state-change`, getPlayerState.call(this, response))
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
      processMethod: processWaitBBState.bind(false)
    }]
  )
}

export default {
  requestMethod: setWaitForBigBlindState,
  responseHandlers: [{
    triggerAction: 'WaitBBStateResponse',
    processMethod: processWaitBBState.bind(true)
  }]
}
