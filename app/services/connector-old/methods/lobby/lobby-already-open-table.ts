async function alreadyOpenTableRequest(lobbyId, gameType, gameId) {
  const request = {
    type: 'userPlayedTableRequest',
    classObj: {
      sessionId: this.session.sessionId,
      userId: this.session.userId,
      gameType: gameType,
      lobbyId: lobbyId,
      gameId: gameId,
    },
  }

  return await this.lobbySocket.emitAsync('request', request, (err, data) => {
    if (err) {
      return err
    }
  })
}

export default {
  requestMethod: alreadyOpenTableRequest,
}
