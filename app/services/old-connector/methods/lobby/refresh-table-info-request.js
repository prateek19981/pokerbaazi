async function refreshTableInfoRequest(session, tableId, gameType) {
  const request = {
    type: 'RefreshTableInfoRequest',
    classObj: {
      cashTable: true,
      gameType: gameType,
      tableId: tableId,
      sessionId: session.sessionId,
      userId: session.userId,
    },
  }
  this.lobbySocket.emit('request', request, (err, data) => {
    if (err) {
      return err
    }
  })
}
export default {
  requestMethod: refreshTableInfoRequest,
  // triggerAction: 'fetchGameResponse',
  // responseHandlers: [
  //   {
  //     processMethod: waitingListResponseHandler,
  //     mobxEventName: 'waitListStatus',
  //   },
  // ],
}
