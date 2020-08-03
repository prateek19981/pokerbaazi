// import { TourneyConnector } from '../../connector'

async function tourneyReJoinTable(
  // this: TourneyConnector,
  tournamentId,
  serverId,
  gameType,
) {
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
    this.emit('tourneyJoinNowTableResponse', response)
  } catch (err) {
    console.error('Error at tourneyReJoinTable: ', err)
    return err
  }
}

// namespace ws/serverId:TournamentIdTD
export default {
  requestMethod: tourneyReJoinTable,
}
