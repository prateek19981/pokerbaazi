import { TableConnector } from '../../connector'

const extractInfo = response => {
  if (!response) {
    return {
      balance: -1,
      topUpLoad: -1,
      message: null,
    }
  }

  const res: any = {}
  res.balance = response.balance
  res.topUpLoad = response.topupLoad
  res.message = response.message

  return res
}

async function getUserTopUpAvailability(this: TableConnector, roomId, index, override, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'TopupLoadRequest',
    classObj: {
      tableIndex: index,
      override: override,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    const res = extractInfo(response.classObj)
    this.emit('topUpAvailability', res)
  } catch (err) {
    console.error('Error at getUserTopUpAvailability: ', err)
    return err
  }
}

export default {
  requestMethod: getUserTopUpAvailability,
  triggerAction: 'topUpLoadResponse',
}
