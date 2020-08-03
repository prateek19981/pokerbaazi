// import { TourneyConnector } from '../../connector'

async function tourneyGetDetails(
  // this: TourneyConnector,
  tournamentId,
  serverId,
  gameType,
) {
  const _socket = await this.getSocket(tournamentId, serverId)

  const request = {
    type: 'TournamentDetailsRequest',
    classObj: {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: this._session.USER_ID,
      sessionId: this._session.SESSION_ID,
    },
  }

  try {
    const response = await _socket.emitAsync('request', request)
    this.emit('tourneyDetailsResponse', response)
  } catch (err) {
    console.error('Error at tourneyGetDetails: ', err)
    return err
  }
}

// namespace ws/serverId:TournamentIdTD
export default {
  requestMethod: tourneyGetDetails,
  triggerAction: 'TournamentDetailsResponse',
  responseHandlers: [
    {
      processMethod: null,
      mobxEventName: 'tourneyDetailsResponse',
    },
  ],
}
