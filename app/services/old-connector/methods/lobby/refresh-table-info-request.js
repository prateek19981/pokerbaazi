async function refreshTableInfoRequest(tableId, gameType) {
  const request = {
    type: 'RefreshTableInfoRequest',
    classObj: {
      cashTable: true,
      gameType: gameType,
      tableId: tableId,
      sessionId: this.session.sessionId,
      userId: this.session.userId,
    },
  }
  return await this.lobbySocket.emitAsync('request', request, (err, data) => {
    if (err) {
      return err
    }
  })
}

export default {
  requestMethod: refreshTableInfoRequest,
}
