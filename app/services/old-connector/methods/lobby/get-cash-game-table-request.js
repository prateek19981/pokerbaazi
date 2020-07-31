async function getCashGameTable(gameId, bigBlind, gameType, coinType) {
  const socket = await this.getLobbySocket()
  const request = {
    type: 'CashGameGroupTablesRequest',
    classObj: {
      gameType: gameType,
      bigBlind: bigBlind,
      gameId: gameId,
      coinType: coinType,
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
      this.emit('CashGameGroupTablesResponse', JSON.parse(data))
    } catch (err) {
      console.error('Error: ', err)
      return err
    }
  })
}
export default {
  requestMethod: getCashGameTable,
}
