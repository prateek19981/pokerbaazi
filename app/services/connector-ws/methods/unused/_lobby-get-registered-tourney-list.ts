import { LobbyConnector } from '../../connector'

async function getRegisteredTourneyList(this: LobbyConnector, lobbyId, gameType) {
  const session = this.getSession()

  const request = {
    type: 'MyRegTournamentGroupingDetailsRequest',
    classObj: {
      lobbyId: lobbyId,
      sessionId: session.SESSION_ID,
      userId: session.USER_ID,
      gameType: gameType,
    },
  }

  const response = await this._socket.emitAsync('request', request)
  return response
  // this.emit('registeredMainTourneyDetailsResponse', response)
}

export default {
  requestMethod: getRegisteredTourneyList,
}
