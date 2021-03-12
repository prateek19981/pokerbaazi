import { TableConnector } from '../../connector'

async function setShowCards(this: TableConnector, showCardDetails: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'ShowCardRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        sessionId: session.SESSION_ID,
        ...showCardDetails,
      },
    )

    return response // Do we need this response?
  } catch {
    // Handle Error
  }

}

export default {
  requestMethod: setShowCards
}
