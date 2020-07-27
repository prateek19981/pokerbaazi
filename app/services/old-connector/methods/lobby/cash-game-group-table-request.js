async function cashGameGroupTableRequest(session, bigBlind, gameId, coinType, gameType) {
  const request = {
    type: 'CashGameGroupTablesRequest',
    classObj: {
      bigBlind: bigBlind,
      gameId: gameId,
      coinType: coinType,
      userId: session.userId,
      sessionId: session.sessionId,
      gameType: gameType,
    },
  }

  await this.lobbySocket.emit('request', request, (err, data) => {
    if (err) {
      return err
    }

    try {
      const parsedData = JSON.parse(data)
      this.emit('CashGameGroupTablesResponse', parsedData)
    } catch (err) {
      console.error('Error: ', err)
      return err
    }
  })
}
export default {
  requestMethod: cashGameGroupTableRequest,
  // triggerAction: 'fetchGameResponse',
  // responseHandlers: [
  //   {
  //     processMethod: waitingListResponseHandler,
  //     mobxEventName: 'waitListStatus',
  //   },
  // ],
}
