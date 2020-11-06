import { TableConnector } from '../../connector'

function processAdvancePlayerAction(this: TableConnector, response) {
  this.emit('advancePlayerAction', response)
}

async function setUserAdvanceAction(this: TableConnector, checkKey, betAmount) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'AdvancedCheckUpdateAction', {
      roomId: this._roomId,
      gameType: this._gameType,
      checkKey: checkKey,
      betAmount: betAmount,
      sessionId: session.SESSION_ID,
    }
  )
}

export default {
  requestMethod: setUserAdvanceAction,
  // triggerAction: 'advancePlayerActionResponse',
}
