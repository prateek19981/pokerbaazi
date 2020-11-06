import { TableConnector } from '../../connector'

async function sendSmiley(this: TableConnector, smileyId) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'SmilyRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      smilyId: smileyId,
      sessionId: session.SESSION_ID,
    }
  )

  return true
}

function getSmileyDetails(this: TableConnector, response) {
  if (!response) return { smileyId: -1, smileySeatId: -1 }

  return {
    smileyId: this.parseInt(response.smilyId),
    smileySeatId: this.parseInt(response.tableIndex)
  }
}

export default {
  requestMethod: sendSmiley,
  responseHandlers: [{
    triggerAction: 'SmilyResponse',
    mobxEventName: 'showSmiley',
    processMethod: getSmileyDetails,
  }]
}
