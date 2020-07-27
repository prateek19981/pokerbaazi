async function getCashGameTable(session, gameId, bigBlind, gameType, coinType) {
  const socket = await this.getLobbySocket(session)
  const request = {
    type: 'CashGameGroupTablesRequest',
    classObj: {
      gameType: gameType,
      bigBlind: bigBlind,
      gameId: gameId,
      coinType: coinType,
      userId: session.userId,
      sessionId: session.sessionId,
    },
  }
  await socket.emit('request', request, (err, data) => {
    if (err) {
      // console.error('Error: ', err)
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
  // triggerAction: 'fetchGameResponse',
  // responseHandlers: [
  //   {
  //     processMethod: waitingListResponseHandler,
  //     mobxEventName: 'waitListStatus',
  //   },
  // ],
}
