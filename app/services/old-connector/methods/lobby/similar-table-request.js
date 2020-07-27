import { self } from '../../connector'

async function similarTablesRequest(tableId, userId, gameType, lobbyId) {
  const request = {
    type: 'SimilarTablesRequest',
    classObj: {
      gameType: gameType,
      lobbyId: lobbyId,
      ofcTable: false,
      sessionId: self.session.sessionId,
      tableId: tableId,
      userId: userId,
    },
  }

  await self.lobbySocket.emit('request', request, (err, data) => {
    if (err) {
      console.info('Error', err)
      return err
    }
    try {
      this.emit('similarTableResponse', JSON.parse(data))
    } catch (err) {
      console.error('Error: ', err)
      return err
    }
  })
}
export default {
  requestMethod: similarTablesRequest,
  // triggerAction: 'fetchGameResponse',
  // responseHandlers: [
  //   {
  //     processMethod: waitingListResponseHandler,
  //     mobxEventName: 'waitListStatus',
  //   },
  // ],
}
