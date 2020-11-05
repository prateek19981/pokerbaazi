import { RegularTableConnector } from '../../connector'

const getUserShowCardsDetails = response => {
  if (!response) return []

  return [response.showCardNo1, response.showCardNo2, response.showCardNo3, response.showCardNo4, response.showCardNo5]
}

async function setUserShowCard(this: RegularTableConnector, roomId, showCardNo1, showCardNo2, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'ShowCardRequest',
    classObj: {
      showCardNo1: showCardNo1,
      showCardNo2: showCardNo2,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  const response = await this._socket.emitAsync('request', request)

  // TODO: Remove below events once integrated with poker-table-view model

  this.emit('showCards', getUserShowCardsDetails(response.classObj))

  return getUserShowCardsDetails(response.classObj)
}

export default {
  requestMethod: setUserShowCard,
  // triggerAction: 'showCardResponse',
}
