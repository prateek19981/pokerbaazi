import { TableConnector } from '../../connector'

function getUserProfitLossDetails(this: TableConnector, response) {
  if (!response.usersProfitLossList) return { userProfitList: [] }

  return { userProfitList: response.usersProfitLossList }
}

async function getProfitLossDetails(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'UsersProfitLossRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      sessionId: session.SESSION_ID,
    }
  )

  // FIXME: Remove below event once integrated with poker-table-view model

  this.emit('tableUsersProfitLoss', getUserProfitLossDetails.call(this, response.classObj))

  // return getUserProfitLossDetails(response.classObj)
}

export default {
  requestMethod: getProfitLossDetails,
  // triggerAction: 'userProfitLossResponse',
}
