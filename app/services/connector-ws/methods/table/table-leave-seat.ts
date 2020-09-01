import { TableConnector } from '../../connector'

async function leaveSeat(this: TableConnector, roomId, seatId, isButtonTriggered, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'StandRequest',
    classObj: {
      tableIndex: seatId,
      isButtonTrigger: isButtonTriggered,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }
  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at leaveSeat: ', err)
    return err
  }
}

export function userStandActionResponseHandler(response) {
  if (!response) {
    return {
      seatId: -1,
      isSeatLeft: null,
      caption: null,
    }
  }

  const res: any = {}
  try {
    res.seatId = response.tableIndex
    res.isSeated = false
    // res.isSeatLeft = true
    // res.caption = 'Seat Left'
  } catch (err) {
    console.error('Error at userStandActionResponseHandler: ', err)
    return err
  }
  return res
}

export default {
  requestMethod: leaveSeat,
  triggerAction: 'UserStandActionResponse',
  responseHandlers: [
    {
      processMethod: userStandActionResponseHandler,
      mobxEventName: 'leaveSeat',
    },
  ],
}
