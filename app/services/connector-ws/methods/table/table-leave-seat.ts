import { TableConnector } from '../../connector'

function processLeaveSeat(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.leaveSeatId = this.parseInt(source.tableIndex)
  result.userInGame = false
  result.userSeatId = false
  result.timestamp = source.timestamp

  // this.fireEvent('table-leave-seat', result)
}

function processAutoLeaveSeat(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.leaveSeatId = this.parseInt(source.tableIndex)

  // this.fireEvent('table-auto-leave-seat', result)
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
