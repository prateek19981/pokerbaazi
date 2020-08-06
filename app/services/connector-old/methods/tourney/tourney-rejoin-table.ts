import { TourneyConnector } from '../../connector'

async function reJoinTable(this: TourneyConnector, tournamentId, serverId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'TournamentJoinNowTableRequest',
    classObj: {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: session.USER_ID,
      userName: session.USERNAME,
      sessionId: session.SESSION_ID,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('tourneyReJoinTableResponse', response)
  } catch (err) {
    console.error('Error at reJoinTable: ', err)
    return err
  }
}

// namespace ws/serverId:TournamentIdTD
export default {
  requestMethod: reJoinTable,
}
