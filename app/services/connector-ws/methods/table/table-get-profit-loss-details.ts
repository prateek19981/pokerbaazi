import { TableConnector } from '../../connector'

function processUserProfitLossDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { userProfitLossList: [] }

  if (source.usersProfitLossList) {
    result.userProfitLossList = source.usersProfitLossList.map(item => ({
      userName: this.parseString(item.userName),
      userId: this.parseInt(item.userId),
      profit: this.parseFloat(item.profit),
      buyIn: this.parseFloat(item.buyIn)
    }))
  }

  result.timestamp = source.timestamp

  // this.fireEvent('table-users-profit-loss', result)
  return result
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

  return processUserProfitLossDetails.call(this, response)
}

export default {
  requestMethod: getProfitLossDetails
}
