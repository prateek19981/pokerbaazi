import { TableConnector } from '../../connector'

function processLeaveSeat(this: TableConnector, response: any) {
  const source = response.classObj
  const gameState: any = { }
  const freeSeat = { removeSeat: { seatId: null }, timestamp: 0 }

  gameState.userInGame = false
  gameState.userSeated = false
  gameState.userSeatId = null
  gameState.gamePostBlind = false
  gameState.showPostBlindCheckbox = false
  gameState.userState = ''
  gameState.timestamp = source.timestamp

  freeSeat.removeSeat.seatId = this.parseInt(source.tableIndex)
  freeSeat.timestamp = source.timestamp

  this.fireEvent('table-state-update', gameState)

  // Animation event

  this.fireEvent('table-free-seat', freeSeat)
}

function processAutoLeaveSeat(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const gameState: any = { }
  const freeSeat = { removeSeat: { seatId: null }, timestamp: 0 }

  freeSeat.removeSeat.seatId = this.parseInt(source.tableIndex)
  freeSeat.timestamp = source.timestamp

  if (this.parseInt(source.userId) === session.USER_ID) {
    gameState.userInGame = false
    gameState.userSeated = false
    gameState.userSeatId = null
    gameState.gamePostBlind = false
    gameState.showPostBlindCheckbox = false
    gameState.userState = ''
    gameState.timestamp = source.timestamp

    this.fireEvent('table-state-update', gameState)
  }

  // Animation event

  this.fireEvent('table-free-seat', freeSeat)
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
