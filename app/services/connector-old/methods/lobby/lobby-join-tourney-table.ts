// TODO: Remove following when done:
// @ts-nocheck

async function joinTourneyTable(tournamentId, gameType) {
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
  return await this.lobbySocket.emitAsync('request', request, (err, data) => {
    if (err) {
      return err
    }

    try {
      this.emit('TournamentJoinNowTableResponse', JSON.parse(data))
    } catch (err) {
      console.error('Error: ', err)
      return err
    }
  })
}

export default {
  requestMethod: joinTourneyTable,
}
