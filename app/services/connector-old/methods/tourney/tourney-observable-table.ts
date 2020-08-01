async function tourneyObserveTableRequest(tableId, serverId, gameType) {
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

  return await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error: ', err)
      return err
    }
    try {
      this.emit('tourneyObserveTableResponse', JSON.parse(data))
      this.disconnectSocket()
    } catch (err) {
      console.error('Error: ', err)
      return err
    }
  })
}

export default {
  requestMethod: tourneyObserveTableRequest,
}
