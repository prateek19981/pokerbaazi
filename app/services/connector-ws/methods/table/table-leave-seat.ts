import { TableConnector } from '../../connector'

export function getUserLeaveSeatDetails(response) {
  if (!response) return {}
  return { userSeatId: response.tableIndex }
}

function processLeaveSeat(this: TableConnector, response) {
  this.emit('leaveSeat', getUserLeaveSeatDetails(response))
}

async function leaveSeat(this: TableConnector, roomId, seatId, isButtonTriggered, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'StandRequest', {
      tableIndex: seatId,
      isButtonTrigger: isButtonTriggered,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
    [{
      triggerAction: 'UserStandActionResponse',
      processMethod: processLeaveSeat,
    }]
  )
  return true
}

export default {
  requestMethod: leaveSeat,
  responseHandlers: [{
    triggerAction: 'UserStandActionResponse',
    processMethod: processLeaveSeat,
  }]
}
