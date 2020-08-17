import { TableConnector } from '../../connector'

async function joinWaitingList(this: TableConnector, roomId, add, gameType) {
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

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at joinWaitingList: ', err)
    return err
  }
}

function waitingListResponseHandler(response) {
  if (!response) {
    return {
      userPosition: -1,
      userJoinedWaitingList: null,
      showJoinWaitListButton: null,
      waitListSize: -1,
    }
  }
  const res: any = {}
  try {
    res.userPosition = Number(response.waitListUsersPosition)
      ? Object.keys(response.waitListUsersPosition)[0]
      : null
    res.userJoinedWaitingList = response.waitingListButton
    res.showJoinWaitListButton = response.joinWaitListButton
    res.waitListSize = Object.keys(response.waitListUsersPosition).length
  } catch (err) {
    console.error('Error at waitingListResponseHandler: ', err)
    return err
  }
  return res
}

export default {
  requestMethod: joinWaitingList,
  triggerAction: 'WaitingListResponse',
  responseHandlers: [
    {
      processMethod: waitingListResponseHandler,
      mobxEventName: 'waitListStatus',
    },
  ],
}
