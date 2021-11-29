import { LobbyConnector } from '../../connector'

function processPrivateTableList(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = { success: true, list: [], maxTableCount: null }

  const isSuccess = this.parseInt(source.error) === 0

  const allTables = source.privateTableDetails
  if (allTables && isSuccess) {

    allTables.forEach((table) => {
      result.list.push({
        id: this.parseInt(table.id),
        roomId: this.parseInt(table.tableId),
        tourneyId: this.parseInt(table.tournamentId),
        gameId: this.parseInt(table.gameId),
        inviteCode: this.parseInt(table.inviteCode),
        smallBlind: this.parseFloat(table.smallBlind),
        bigBlind: this.parseFloat(table.bigBlind),
        minBuyIn: this.parseInt(table.minBuyIn),
        maxBuyIn: this.parseInt(table.maxBuyIn)
      })
    })

    result.maxTableCount = this.parseInt(source.maxTableCount)
  }

  return result
}

async function getPrivateTableList(this: LobbyConnector, gameType: number) {
  const session = this.getSession()
  try {
    const response: any = await this.emitAsync(
      'PlayersPrivateTablesRequest', {
        sessionId: session.SESSION_ID,
        userId: session.USER_ID,
        gameType: gameType,
      }
    )
    return processPrivateTableList.call(this, response)
  } catch (error) {
    return { success: false }
  }

}

export default {
  requestMethod: getPrivateTableList
}
