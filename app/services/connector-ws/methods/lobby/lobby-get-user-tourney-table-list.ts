import { LobbyConnector } from '@services'

function processUserTourneyTableListHandler(this: LobbyConnector, response) {
  const source = response.classObj
  const data = {
    userTourneyTableList: [],
    timestamp: 0
  }

  if (source.tableDetails) {
    source.tableDetails.forEach(table => !(this.parseInt(table.maxPlayers) > 8) &&
      data.userTourneyTableList.push({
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

  data.timestamp = this.parseInt(source.timestamp)
  this.fireEvent('lobby-auto-user-tourney-table-list', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentGamePlayedTablesResponse',
    processMethod: processUserTourneyTableListHandler
  }]
}
