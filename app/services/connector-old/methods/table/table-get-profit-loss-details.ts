import { TableConnector } from '../../connector'

const extractInfo = response => {
  if (!response.usersProfitLossList) {
    return {
      userProfitList: {
        userName: -1,
        profit: -1,
      },
    }
  }

  const res = []
  response.usersProfitLossList.map(ele => {
    res.push({ userName: ele.userId, profit: ele.profit })
  })
  return { userProfitList: res }
}

async function getProfitLossDetails(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'UsersProfitLossRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('tableUsersProfitLoss', extractInfo(response.classObj))
  } catch (err) {
    console.error('Error at getProfitLossDetails: ', err)
    return err
  }
}

export default {
  requestMethod: getProfitLossDetails,
  triggerAction: 'userProfitLossResponse',
}
