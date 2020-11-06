import { TableConnector } from '../../connector'

function getUserProfitLossDetails(this: TableConnector, response) {
  if (response.usersProfitLossList) {
    return { userProfitList: response.usersProfitLossList }
  }

  return { userProfitList: [] }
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

  // FIXME: Remove below event once integrated with poker-table-view model

  // this.emit('tableUsersProfitLoss', getUserProfitLossDetails(response.classObj))

  // return getUserProfitLossDetails(response.classObj)
}

export default {
  requestMethod: getProfitLossDetails,
  // triggerAction: 'userProfitLossResponse',
}
