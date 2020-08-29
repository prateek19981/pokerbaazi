import { TableConnector } from '../../connector'

const getUserProfitLossDetails = response => {
  if (!response.usersProfitLossList) return { userProfitList: [] }

  return { userProfitList: response.usersProfitLossList }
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
    this.emit('tableUsersProfitLoss', getUserProfitLossDetails(response.classObj))
  } catch (err) {
    console.error('Error at getProfitLossDetails: ', err)
    return err
  }
}

export default {
  requestMethod: getProfitLossDetails,
  triggerAction: 'userProfitLossResponse',
}
