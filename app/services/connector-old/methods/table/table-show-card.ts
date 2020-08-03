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
  res.push(response.showCardNo3)
  res.push(response.showCardNo4)
  res.push(response.showCardNo5)

  return res
}

async function tableShowCard(this: TableConnector, roomId, showCardNo1, showCardNo2, gameType) {
  const request = {
    type: 'ShowCardRequest',
    classObj: {
      showCardNo1: showCardNo1,
      showCardNo2: showCardNo2,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('showCards', extractInfo(response.classObj))
  } catch (err) {
    console.error('Error at tableShowCard: ', err)
    return err
  }
}

export default {
  requestMethod: tableShowCard,
  triggerAction: 'showCardResponse',
}
