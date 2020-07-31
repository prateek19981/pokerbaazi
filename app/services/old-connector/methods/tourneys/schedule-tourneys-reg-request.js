async function scheduleTourneyRequest(action, tournamentId, serverId, gameType) {
  const socket = await this.getTourneySocket(tournamentId, serverId)

  const request = {
    type: 'ScheduledTournmentRegRequest',
    classObj: {
      action: action,
      tournamentId: tournamentId,
      gameType: gameType,
      userId: this.session.userId,
      sessionId: this.session.sessionId,
    },
  }
  await socket.emit('request', request, (err, data) => {
    if (err) {
      console.error('Error: ', err)
      return err
    }

    try {
      return JSON.parse(data)
    } catch (err) {
      console.error('Error: ', err)
    }
  })
}
// namespace ws/serverId:TournamentIdTD
export default {
  requestMethod: scheduleTourneyRequest,
}
