import { LobbyConnector } from '../../connector'

function processCashGameTableDetails(this: LobbyConnector, response) {
  let data = []

  if (response) {
    const source = response.classObj.cashGameGroupTables
    data = source.map(ele =>
      ({
        id: this.parseString(ele.id),
        // id: this.makeId('table', ele.id), // will return 'table-12345789456'
        averageStack: this.parseInt(ele.averageStack),
        runItTwice: ele.runItTwiceTable !== 0,
        currentPlayersCount: this.parseInt(ele.currentPlayerCount),
        maxPlayersCount: this.parseInt(ele.maxPlayers),
        roomId: this.parseInt(ele.id),
        tournamentId: this.parseInt(ele.tournamentId),
        serverId: this.parseInt(ele.serverId),
        gameType: this.parseInt(response.classObj.gameId),
        isAnonymous: ele.anonymousTable !== 0,
        straddle: ele.straddle !== 0,
        tournamentName: this.parseString(ele.tournamentName),
        serverUrl: this.parseString(ele.serverURL),
        smallBlind: this.parseInt(response.classObj.smallBlind),
        bigBlind: this.parseInt(response.classObj.bigBlind),
        lobbyId: this.parseInt(response.classObj.lobbyId),
      }),
    )
  }

  this.emit('cashGameTableListResponse', data)
}

async function getCashGameTableList(this: LobbyConnector, gameId, gameType, coinType, bigBlind) {

  const session = this.getSession()

  const response: any = await this.emitAsync(
    'CashGameGroupTablesRequest', {
      bigBlind: bigBlind,
      gameId: gameId,
      gameType: gameType,
      coinType: coinType,
      sessionId: session.SESSION_ID,
      userId: session.USER_ID
    }
  )

  processCashGameTableDetails.call(this, response.classObj)
}

export default {
  requestMethod: getCashGameTableList,
}
