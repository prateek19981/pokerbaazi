import { LobbyConnector } from '@services'

function processUserTourneyTableList(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result: any = { userTourneyTableList: [] }

  result.userTourneyTableList = !(this.parseInt(source.maxPlayers) > 8) ? [{
    id: this.getId('table', this.parseString(source.id)),
    roomId: this.parseInt(source.id),
    gameId: this.parseInt(source.gameId),
    tourneyId: this.parseInt(source.tournamentId),
    serverId: this.parseInt(source.serverId),
    lobbyId: this.parseInt(source.lobbyId),
    gameType: this.parseInt(source.gameType),
    serverUrl: this.parseString(source.serverURL)
  }] : []

  result.timestamp = source.timestamp

  this.fireEvent('lobby-auto-user-tourney-table-list', result)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentTableStartResponse',
    processMethod: processUserTourneyTableList
  }]
}
