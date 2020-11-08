import { TableConnector } from '../../connector'

// function getBlindState(this: TableConnector, response) {
//   if (response) {
//     return {
//       autoPostBB: response.status === 1,
//       showAutoPostBB: response.gameResponse,
//     }
//   }
//
//   return {}
// }

function getPlayerState(this: TableConnector, data) {
  // We set status = -2 because it will result in no badge on UI.
  // Server send us unnecessary WaitBBStateResponse response.
  return { seatId: this.parseInt(data.tableIndex), status: this.parseInt(data.status) ? -2 : 1 }
}

function processWaitBBState(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'auto' : 'game'
  // this.emit(`${eventType}-autoPostBB`, getBlindState.call(this, response))
  this.emit(`${eventType}-player-state-change`, getPlayerState.call(this, response))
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

  return true
}

export default {
  requestMethod: setWaitForBigBlindState,
  responseHandlers: [{
    triggerAction: 'WaitBBStateResponse',
    processMethod: processWaitBBState.bind(true)
  }]
}
