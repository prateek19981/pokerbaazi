import { TableConnector } from '../../connector'

const extractInfo = response => {
  if (!response) {
    return [
      {
        showCardNo1: null,
        showCardNo2: null,
      },
    ]
  }
  const res = []
  res.push(response.showCardNo1)
  res.push(response.showCardNo2)

  return res
}

async function setUserShowCard(this: TableConnector, roomId, showCardNo1, showCardNo2, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'ShowCardRequest',
    classObj: {
      showCardNo1: showCardNo1,
      showCardNo2: showCardNo2,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('showCards', extractInfo(response.classObj))
  } catch (err) {
    console.error('Error at setUserShowCard: ', err)
    return err
  }
}

export default {
  requestMethod: setUserShowCard,
  triggerAction: 'showCardResponse',
}
