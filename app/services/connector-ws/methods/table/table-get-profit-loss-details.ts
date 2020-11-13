import { TableConnector } from '../../connector'

function processUserProfitLossDetails(this: TableConnector, response) {
  const data = { userProfitLossList: [], timestamp: 0 }

  if (response.usersProfitLossList) {
    data.userProfitLossList = response.usersProfitLossList.map(item => ({
      userName: this.parseString(item.userName),
      userId: this.parseInt(item.userId),
      profit: this.parseFloat(item.profit),
      buyIn: this.parseFloat(item.buyIn)
    }))

    data.timestamp = this.parseInt(response.timestamp)
  }
  this.fireEvent('table-users-profit-loss', data)

}

async function getProfitLossDetails(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  const response: any = await this.emitAsync(
    'UsersProfitLossRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID
    }
  )

  processUserProfitLossDetails.call(this, response.classObj)
}

export default {
  requestMethod: getProfitLossDetails
}
