import { TableConnector } from '../../connector'

function processBBTarget(this: TableConnector, response) {
  // FIXME: Does this request even send any response?
  const data: any = { timestamp: 0 }

  if (response) {
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-bb-target-response', data)
}

async function setWaitForBigBlindTurn(this: TableConnector, bbTarget) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'BBTargetRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      bbTarget: bbTarget ? 1 : 0,
      sessionId: session.SESSION_ID
    }
  )
}

export default {
  requestMethod: setWaitForBigBlindTurn
}
