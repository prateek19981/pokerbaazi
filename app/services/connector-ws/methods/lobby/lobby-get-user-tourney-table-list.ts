import { LobbyConnector } from '@services'

function processUserTourneyTableListHandler(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = { userTourneyTableList: [], timestamp: 0 }

  if (source.tableDetails) {
    source.tableDetails.forEach(table => !(this.parseInt(table.maxPlayers) > 8) &&
      result.userTourneyTableList.push({
        id: this.getId('table', this.parseString(source.tableId)),
        roomId: this.parseInt(table.tableId),
        gameId: this.parseInt(table.gameId),
        tourneyId: this.parseInt(table.tournamentId),
        serverId: this.parseInt(table.serverId),
        lobbyId: this.parseInt(table.lobbyId),
        gameType: this.parseInt(table.gameType),
        serverUrl: this.parseString(table.serverURL)
      })
    )
  }

  result.timestamp = this.parseInt(source.timestamp)

  this.fireDataEvent('lobby-auto-user-tourney-table-list', result)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentGamePlayedTablesResponse',
    processMethod: processUserTourneyTableListHandler
  }]
}
