import { LobbyConnector } from '@services'

function processUserTourneyTableList(this: LobbyConnector, response) {
  const source = response.classObj
  const data = {
    timestamp: 0,
    userTourneyTableList: []
  }

  data.userTourneyTableList = !(this.parseInt(source.maxPlayers) > 8) ? [{
    id: this.getId('table', this.parseString(source.id)),
    roomId: this.parseInt(source.id),
    gameId: this.parseInt(source.gameId),
    tourneyId: this.parseInt(source.tournamentId),
    serverId: this.parseInt(source.serverId),
    lobbyId: this.parseInt(source.lobbyId),
    gameType: this.parseInt(source.gameType),
    serverUrl: this.parseString(source.serverURL)
  }] : []

  data.timestamp = this.parseInt(source.timestamp)

  this.fireEvent('lobby-auto-user-tourney-table-list', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentTableStartResponse',
    processMethod: processUserTourneyTableList
  }]
}
