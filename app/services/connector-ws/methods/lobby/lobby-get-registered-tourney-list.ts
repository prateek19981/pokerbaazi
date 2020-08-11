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

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('registeredMainTourneyDetailsResponse', response)
  } catch (err) {
    console.error('Error at getRegisteredTourneyList: ', err)
    return err
  }
}

export default {
  requestMethod: getRegisteredTourneyList,
}
