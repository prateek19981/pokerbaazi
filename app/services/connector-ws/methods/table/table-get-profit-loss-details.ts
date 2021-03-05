import { TableConnector } from '../../connector'

function processUserProfitLossDetails(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.usersProfitLossList) {
    return source.usersProfitLossList.map(item => ({
      username: this.parseString(item.userName),
      userId: this.parseInt(item.userId),
      profit: this.parseFloat(item.profit),
      buyIn: this.parseFloat(item.buyIn)
    }))
  }

  return []
}

async function getProfitLossDetails(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'UsersProfitLossRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        sessionId: session.SESSION_ID,
      },
    )

    return processUserProfitLossDetails.call(this, response)
  } catch {
    return []
  }
}

export default {
  requestMethod: getProfitLossDetails
}
