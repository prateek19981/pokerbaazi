import { TableConnector } from '../../connector'

function processAdvancePlayerAction(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.isSuccess = true
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-advance-player-action', { isSuccess: true })
}

async function setUserAdvanceAction(this: TableConnector, checkKey, betAmount) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'AdvancedCheckUpdateAction', {
      roomId: this.roomId,
      gameType: this.gameType,
      checkKey: checkKey,
      betAmount: betAmount,
      sessionId: session.SESSION_ID
    }
  )
}

export default {
  requestMethod: setUserAdvanceAction
}
