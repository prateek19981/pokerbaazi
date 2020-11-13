import { TableConnector } from '../../connector'

function processLeaveSeat(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.leaveSeatDetails = this.parseInt(response.tableIndex)
    data.isSeated = false
    data.isPlaying = false
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-leave-seat', data)
}

function processAutoLeaveSeat(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.leaveSeatDetails = this.parseInt(response.tableIndex)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-auto-leave-seat', data)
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
      processMethod: processLeaveSeat
    }]
  )
}

export default {
  requestMethod: leaveSeat,
  responseHandlers: [{
    triggerAction: 'UserStandActionResponse',
    processMethod: processAutoLeaveSeat
  }]
}
