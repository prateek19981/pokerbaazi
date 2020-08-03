import { LobbyConnector } from '../../connector'

async function getRegisteredTourneyDetails(this: LobbyConnector, lobbyId, gameType) {
  const request = {
    type: 'MyRegTournamentGroupingDetailsRequest',
    classObj: {
      lobbyId: lobbyId,
      sessionId: this._session.SESSION_ID,
      userId: this._session.USER_ID,
      gameType: gameType,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('registeredTourneyDetailsResponse', response)
  } catch (err) {
    console.error('Error at getRegisteredTourneyDetails: ', err)
    return err
  }
}

export default {
  requestMethod: getRegisteredTourneyDetails,
}
