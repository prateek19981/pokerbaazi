import { RegularTableConnector } from '../../connector'

const getUserProfitLossDetails = response => {
  if (!response.usersProfitLossList) return { userProfitList: [] }

  return { userProfitList: response.usersProfitLossList }
}

async function getProfitLossDetails(this: RegularTableConnector, roomId, gameType) {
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

  const response = await this._socket.emitAsync('request', request)

  // TODO: Remove below event once integrated with poker-table-view model

  this.emit('tableUsersProfitLoss', getUserProfitLossDetails(response.classObj))

  return getUserProfitLossDetails(response.classObj)
}

export default {
  requestMethod: getProfitLossDetails,
  // triggerAction: 'userProfitLossResponse',
}
