import { TableConnector } from '../../connector'

async function tableSmiley(this: TableConnector, roomId, smileyId, gameType) {
  const request = {
    type: 'SmilyRequest',
    classObj: {
      smilyId: smileyId,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableSmiley: ', err)
    return err
  }
}

function tableSmileyResponseHandler(response) {
  if (!response) {
    return {
      smileyId: -1,
      seatId: -1,
    }
  }

  const res: any = {}
  try {
    res.smileyId = Number(response.smilyId)
    res.smileySeatId = response.tableIndex
  } catch (err) {
    console.error('Error at smileyResponseHandler', err)
    return err
  }
  return res
}

export default {
  requestMethod: tableSmiley,
  triggerAction: 'SmilyResponse',
  responseHandlers: [
    {
      processMethod: tableSmileyResponseHandler,
      mobxEventName: 'smiley',
    },
  ],
}
