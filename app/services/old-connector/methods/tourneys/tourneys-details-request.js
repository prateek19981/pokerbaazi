async function tourneyDetailsRequest(tournamentId, serverId, gameType) {
  const socket = await this.getSocket(tournamentId, serverId)

  const request = {
    type: 'TournamentDetailsRequest',
    classObj: {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: this.session.userId,
      sessionId: this.session.sessionId,
    },
  }

  return await socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error: ', err)
      return err
    }

    try {
      this.emit('tourneyDetailsResponse', JSON.parse(data))
    } catch (err) {
      console.error('Error: ', err)
    }
  })
}

// namespace ws/serverId:TournamentIdTD
export default {
  requestMethod: tourneyDetailsRequest,
}
