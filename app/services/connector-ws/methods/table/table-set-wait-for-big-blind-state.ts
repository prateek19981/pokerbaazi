import { TableConnector } from '../../connector'

// Server send us unnecessary 'WaitBBStateResponse' response.

function getUserStateInfo(this: TableConnector, response: any) {
  const source = response.classObj
  return {
    seatId: this.parseInt(source.tableIndex),
    status: 'waitingForBlinds',
    gameHandId: this.parseInt(source.playGroupId),
    timestamp: source.timestamp,
  }
}

function processWaitBBState(this: TableConnector, response: any) {
  const userState = getUserStateInfo.call(this, response)

  // Animation events
  this.fireAnimationEvent('table-player-status', userState)
  this.fireAnimationEvent('table-player-status', userState)
}

async function setWaitForBigBlindState(this: TableConnector, status, seatId) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    await this.emitAsync(
      'WaitBBStateRequest',
      {
        roomId: this.roomId,
        gameType: this.gameType,
        tableIndex: seatId,
        status: status ? 1 : 0,
        autoPostBBCheckBox: true,
        sessionId: session.SESSION_ID,
      },
      [
        {
          triggerAction: 'WaitBBStateResponse',
          processMethod: processWaitBBState,
        },
      ],
    )
  } catch {
    // Handle Error
  }
}

export default {
  requestMethod: setWaitForBigBlindState,
  responseHandlers: [
    {
      triggerAction: 'WaitBBStateResponse',
      processMethod: processWaitBBState,
    },
  ],
}
