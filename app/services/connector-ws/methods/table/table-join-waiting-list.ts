import { RESPONSE_TIMEOUT, TableConnector } from '../../connector'

async function joinWaitingList(this: TableConnector, roomId, gameType, add) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'WaitingListRequest',
    classObj: {
      add: add,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  return new Promise((resolve, reject) => {
    this._socket.emitAsync('request', request).catch()

    let timeout = null

    const handleWaitingListDetails = (data: any) => {
      clearTimeout(timeout)
      resolve(data)
    }

    timeout = setTimeout(() => {
      this.off('waitingList', handleWaitingListDetails)

      reject(new Error('Waiting list details not received!'))
    }, RESPONSE_TIMEOUT)

    this.once('waitingList', handleWaitingListDetails)
  })
}

const getWaitingList = (response) => {
  if (!response) {
    return {
      waitingListUserIds: [],
      waitingListEnabled: false
    }
  }
  return {
    waitingListUserIds: response.waitingListUserId,
    waitingListEnabled: response.waitingListButton,
  }
}

export default {
  requestMethod: joinWaitingList,
  responseHandlers: [{
    triggerAction: 'WaitingListResponse',
    mobxEventName: 'waitingList',
    processMethod: getWaitingList,
  }]
}
