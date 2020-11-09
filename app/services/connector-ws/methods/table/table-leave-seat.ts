import { TableConnector } from '../../connector'

export function getUserLeaveSeatDetails(this: TableConnector, response, isAutoResponse) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.timestamp = this.parseInt(response.timestamp)

    if (!isAutoResponse) {
      data.isSeated = false
      data.isPlaying = false
    }
  }

  return data
}

function processLeaveSeat(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'table-auto' : 'table'
  this.fireEvent(`${eventType}-leave-seat`, getUserLeaveSeatDetails.call(this, response, isAutoResponse))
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
