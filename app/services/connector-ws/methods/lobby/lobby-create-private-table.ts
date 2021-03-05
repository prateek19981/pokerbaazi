import { LobbyConnector } from '../../connector'

function processPrivateTable(this: LobbyConnector, response: any) {
  const source = response.classObj

  const result = { success: true, tables: {}, message: '', maxTableCount: null }
  const isSuccess = this.parseInt(source.error) === 0

  const allTables = source.privateTableDetails
  if (allTables?.length > 0 && isSuccess) {

    allTables.map(table => {
      result.tables = {
        id: this.parseInt(table.id),
        tableName: this.parseString(table.tableName),
        roomId: this.parseInt(table.tableId),
        tourneyId: this.parseInt(table.tournamentId),
        gameId: this.parseInt(table.gameId),
        inviteCode: this.parseInt(table.inviteCode),
        smallBlind: this.parseInt(table.smallBlind),
        bigBlind: this.parseInt(table.bigBlind),
        minBuyIn: this.parseInt(table.minBuyIn),
        maxBuyIn: this.parseInt(table.maxBuyIn)
      }
    })

    result.maxTableCount = this.parseInt(allTables.length)
  } else {
    result.tables = null
    result.message = source.message
  }

  return result
}

async function createPrivateTable(this: LobbyConnector, gameType: number, bigBlind: number, gameId: number, maxBuyIn: number, minBuyIn: number, players: number, smallBlind: number) {
  const session = this.getSession()
  try {
    const response: any = await this.emitAsync(
      'PlayersPrivateTableCreateRequest', {
        sessionId: session.SESSION_ID,
        userId: session.USER_ID,
        gameType: gameType,
        bigBlind: bigBlind,
        gameId: gameId,
        maxBuyIn: maxBuyIn,
        minBuyIn: minBuyIn,
        players: players,
        smallBlind: smallBlind
      }
    )
    return processPrivateTable.call(this, response)
  } catch {
    return { success: false }
  }

}

export default {
  requestMethod: createPrivateTable
}
