import { TableConnector } from '../../connector'

async function sendSmiley(this: TableConnector, roomId, smileyId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'SmilyRequest',
    classObj: {
      smilyId: smileyId,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at sendSmiley: ', err)
    return err
  }
}

function smileyResponseHandler(response) {
  if (!response) {
    return {
      smileyId: -1,
      smileySeatId: -1,
    }
  }

  const res: any = {}
  try {
    res.smileyId = Number(response.smilyId)
    res.smileySeatId = response.tableIndex
  } catch (err) {
    console.error('Error at smileyResponseHandler: ', err)
    return err
  }
  return res
}

export default {
  requestMethod: sendSmiley,
  triggerAction: 'SmileyResponse',
  responseHandlers: [
    {
      processMethod: smileyResponseHandler,
      mobxEventName: 'showSmiley',
    },
  ],
}
