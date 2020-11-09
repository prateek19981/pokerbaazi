import { LobbyConnector } from '@services'

function processUserTourneyTableList(this: LobbyConnector, response) {
  const data = {
    timestamp: 0,
    userTourneyTableList: []
  }

  if (response) {
    data.timestamp = this.parseInt(response.timestamp)
    data.userTourneyTableList = !(this.parseInt(response.maxPlayers) > 8) ? [{
      id: this.getId('table', this.parseString(response.id)),
      roomId: this.parseInt(response.id),
      gameId: this.parseInt(response.gameId),
      tourneyId: this.parseInt(response.tournamentId),
      serverId: this.parseInt(response.serverId),
      lobbyId: this.parseInt(response.lobbyId),
      gameType: this.parseInt(response.gameType),
      serverUrl: this.parseString(response.serverURL)
    }] : []
  }

  this.fireEvent('lobby-auto-user-tourney-table-list', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentTableStartResponse',
    processMethod: processUserTourneyTableList
  }]
}
