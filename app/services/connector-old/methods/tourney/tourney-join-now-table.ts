async function tourneyJoinNowTableRequest(tournamentId, serverId, gameType) {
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

  return await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error: ', err)
      return err
    }
    try {
      this.emit('tourneyJoinNowTableResponse', JSON.parse(data))
    } catch (err) {
      console.error('Error: ', err)
      return err
    }
  })
}

// namespace ws/serverId:TournamentIdTD
export default {
  requestMethod: tourneyJoinNowTableRequest,
}
