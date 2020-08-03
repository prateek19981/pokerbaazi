import { TourneyConnector } from '../../connector'

async function getDetails(this: TourneyConnector, tournamentId, serverId, gameType, lobbyId) {
  const _socket = await this.getSocket(tournamentId, serverId, serverId, lobbyId)

  const request = {
    type: 'TournamentDetailsRequest',
    classObj: {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: this.lobbyConnector._session.USER_ID,
      sessionId: this.lobbyConnector._session.SESSION_ID,
    },
  }

  try {
    const response = await _socket.emitAsync('request', request)
    this.emit('tourneyDetailsResponse', response)
  } catch (err) {
    console.error('Error at getDetails: ', err)
    return err
  }
}

// namespace ws/serverId:TournamentIdTD
export default {
  requestMethod: getDetails,
  triggerAction: 'TournamentDetailsResponse',
  responseHandlers: [
    {
      processMethod: null,
      mobxEventName: 'tourneyDetails',
    },
  ],
}
