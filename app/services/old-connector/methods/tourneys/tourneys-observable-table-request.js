async function tourneyObserveTableRequest(tournamentId, tableId, serverId, gameType) {
  const socket = await this.getTourneySocket(tournamentId, serverId)
  const request = {
    type: 'TournamentObserveTableRequest',
    classObj: {
      tournamentId: '',
      tableId: tableId,
      gameType: gameType,
      userName: this.session.userName,
      sessionId: this.session.sessionId,
      userId: this.session.userId,
    },
  }
  await socket.emit('request', request, (err, data) => {
    if (err) {
      console.error('Error: ', err)
      return err
    }
  })
}
export default {
  requestMethod: tourneyObserveTableRequest,
}
