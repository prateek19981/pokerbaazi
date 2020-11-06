import { LobbyConnector } from '../../connector'

function parseCashGameTableDetails(this: LobbyConnector, data) {
  if (!data) return []

  const source = data.classObj.cashGameGroupTables
  return source.map(ele =>
    ({
      id: this.parseString(ele.id) + '',
      averageStack: this.parseInt(ele.averageStack),
      runItTwice: ele.runItTwiceTable !== 0,
      currentPlayersCount: this.parseInt(ele.currentPlayerCount),
      maxPlayersCount: this.parseInt(ele.maxPlayers),
      roomId: this.parseInt(ele.id),
      tournamentId: this.parseInt(ele.tournamentId),
      serverId: this.parseInt(ele.serverId),
      gameType: this.parseInt(data.classObj.gameId),
      isAnonymous: ele.anonymousTable !== 0,
      straddle: ele.straddle !== 0,
      tournamentName: this.parseString(ele.tournamentName),
      serverURL: this.parseString(ele.serverURL),
      smallBlind: this.parseInt(data.classObj.smallBlind),
      bigBlind: this.parseInt(data.classObj.bigBlind),
      lobbyId: this.parseInt(data.classObj.lobbyId),
    }),
  )

}

async function getCashGameTableList(this: LobbyConnector, gameId, gameType, coinType, bigBlind) {

  const session = this.getSession()

  const response = await this._socket.emitAsync(
    'CashGameGroupTablesRequest', {
      bigBlind: bigBlind,
      gameId: gameId,
      gameType: gameType,
      coinType: coinType,
      sessionId: session.SESSION_ID,
      userId: session.USER_ID,
    }
  )

  // this.emit('cashGameTableListResponse', parseCashGameTableDetails(response))

  // return parseCashGameTableDetails(response)

}

export default {
  requestMethod: getCashGameTableList,
}
