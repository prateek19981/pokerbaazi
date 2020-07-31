async function tourneyJoinNowTableRequest(tournamentId, serverId, gameType) {
  const socket = await this.getTourneySocket(tournamentId, serverId)
  const request = {
    type: 'TournamentJoinNowTableRequest',
    classObj: {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: this.session.userId,
      userName: this.session.userName,
      sessionId: this.session.sessionId,
    },
  }
  await socket.emit('request', request, (err, data) => {
    if (err) {
      console.error('Error: ', err)
      return err
    }
  })
}
// namespace ws/serverId:TournamentIdTD
export default {
  requestMethod: tourneyJoinNowTableRequest,
}
