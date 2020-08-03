// import { TourneyConnector } from '../../connector'

async function tourneyObserveTable(
  // this: TourneyConnector,
  tableId,
  serverId,
  gameType,
) {
  const request = {
    type: 'TournamentObserveTableRequest',
    classObj: {
      tournamentId: '',
      tableId: tableId,
      gameType: gameType,
      userName: this._session.USERNAME,
      sessionId: this._session.SESSION_ID,
      userId: this._session.USER_ID,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('tourneyObserveTableResponse', response)
    this.closeSocket()
  } catch (err) {
    console.error('Error at tourneyObserveTable: ', err)
    return err
  }
}

export default {
  requestMethod: tourneyObserveTable,
}
