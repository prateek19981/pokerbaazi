import { TableConnector } from '../../connector'

async function setShowCards(this: TableConnector, cardIndex: number, showCardSelected: boolean) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  // Creating showCardDetails according to gameType
  const showCardDetails = { }
  let gameNumberOfCards = 2
  if (this.gameType === 2) gameNumberOfCards = 4
  if (this.gameType === 17) gameNumberOfCards = 5

  for (let i = 0; i < gameNumberOfCards; i++) {
    const isShowCard = (cardIndex === i && showCardSelected) ? 1 : 0
    showCardDetails[`showCardNo${i + 1}`] = isShowCard
  }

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
