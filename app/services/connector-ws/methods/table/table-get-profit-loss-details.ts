import { TableConnector } from '../../connector'

function processUserProfitLossDetails(this: TableConnector, response) {
  const data = { userProfitList: [] }
  if (response.usersProfitLossList) {
    const userProfitList = response.usersProfitLossList.map(item => ({
      profit: this.parseFloat(item.profit),
      userName: this.parseString(item.userName),
      userId: this.parseInt(item.userId),
      buyIn: this.parseFloat(item.buyIn)
    }))
    data.userProfitList = userProfitList
  }

  this.emit('tableUsersProfitLoss', data)

}

async function getProfitLossDetails(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'UsersProfitLossRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
    }
  )

  processUserProfitLossDetails.call(this, response.classObj)
}

export default {
  requestMethod: getProfitLossDetails,
  // triggerAction: 'userProfitLossResponse',
}
