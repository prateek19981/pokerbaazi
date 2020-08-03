import { LobbyConnector } from '../../connector'

async function rejoinTourneyTable(this: LobbyConnector, tournamentId, gameType) {
  const request = {
    type: 'TournamentJoinNowTableRequest',
    classObj: {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: this._session.USER_ID,
      userName: this._session.USERNAME,
      sessionId: this._session.SESSION_ID,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('joinTourneyTableResponse', response)
  } catch (err) {
    console.error('Error at reJoinTourneyTable: ', err)
    return err
  }
}

export default {
  requestMethod: rejoinTourneyTable,
}
