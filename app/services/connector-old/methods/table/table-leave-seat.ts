import { TableConnector } from '../../connector'

async function tableLeaveSeat(this: TableConnector, roomId, seatId, isButtonTriggered, gameType) {
  const request = {
    type: 'StandRequest',
    classObj: {
      tableIndex: seatId,
      isButtonTrigger: isButtonTriggered,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableLeaveSeat: ', err)
    return err
  }
}

export function tableUserStandActionResponseHandler(response) {
  if (!response) {
    return [
      {
        seatId: -1,
        isSeatLeft: null,
        caption: null,
      },
    ]
  }

  const res: any = {}
  try {
    res.seatId = response.tableIndex
    res.isSeatLeft = true
    res.caption = 'Seat Left'
  } catch (err) {
    console.error('Error at tableUserStandActionResponseHandler', err)
    return err
  }
  return res
}

export default {
  requestMethod: tableLeaveSeat,
  triggerAction: 'UserStandActionResponse',
  responseHandlers: [
    {
      processMethod: tableUserStandActionResponseHandler,
      mobxEventName: 'leaveSeat',
    },
  ],
}
