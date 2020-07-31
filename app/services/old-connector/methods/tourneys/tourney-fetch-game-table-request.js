async function tourneyFetchGameTableRequest(session, lobbyId, gameId, gameType) {
  const request = {
    type: 'TableRequest',
    classObj: {
      lobbyId: lobbyId,
      gameId: gameId,
      gameType: gameType,
      sessionId: session.sessionId,
      userId: session.userId,
    },
  }

  return await this.socket.emitAsync('request', request, (err, data) => {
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

export default {
  requestMethod: tourneyFetchGameTableRequest,
}
