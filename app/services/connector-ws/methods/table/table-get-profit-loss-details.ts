import { TableConnector } from '../../connector'

function processUserProfitLossDetails(this: TableConnector, response) {
  const data = { userProfitList: [] }
  if (response.usersProfitLossList) {
    data.userProfitList = response.usersProfitLossList
  }
  this.emit('tableUsersProfitLoss', data)

}

async function getProfitLossDetails(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'UsersProfitLossRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      sessionId: session.SESSION_ID,
    }
  )
  processUserProfitLossDetails.call(this, response.classObj)
}

export default {
  requestMethod: getProfitLossDetails,
  // triggerAction: 'userProfitLossResponse',
}
