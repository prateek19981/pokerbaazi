import { TableConnector } from '../../connector'

const getUserProfitLossDetails = (response) => {
  if (!response.usersProfitLossList) return { userProfitList: [] }

  return { userProfitList: response.usersProfitLossList }
}

async function getProfitLossDetails(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync
  (
    'UsersProfitLossRequest', {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )

  // FIXME: Remove below event once integrated with poker-table-view model

  this.emit('tableUsersProfitLoss', getUserProfitLossDetails(response.classObj))

  return getUserProfitLossDetails(response.classObj)
}

export default {
  requestMethod: getProfitLossDetails,
  // triggerAction: 'userProfitLossResponse',
}
