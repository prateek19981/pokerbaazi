import { TableConnector } from '../../connector'

function getUserLeaveSeatDetails(this: TableConnector, response) {
  if (response) {
    return { seatId: this.parseInt(response.tableIndex) }
  }

  return {}
}

function processLeaveSeat(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'auto' : 'game'
  this.emit(`${eventType}-leave-seat`, getUserLeaveSeatDetails.call(this, response))
}

async function leaveSeat(this: TableConnector, seatId) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'StandRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      isButtonTrigger: 1,
      tableIndex: seatId,
      sessionId: session.SESSION_ID,
    },
    [{
      triggerAction: 'UserStandActionResponse',
      processMethod: processLeaveSeat.bind(false)
    }]
  )
}

export default {
  requestMethod: leaveSeat,
  responseHandlers: [{
    triggerAction: 'UserStandActionResponse',
    processMethod: processLeaveSeat.bind(true)
  }]
}
