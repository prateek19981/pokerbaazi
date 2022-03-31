import { LobbyConnector } from '@services'

function processRefreshedTourneyList(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = {
    totalPlayers: "",
    totalTables: "",
    totalTournaments: ""

  }
  if (source) {
    if (source?.totalPlayers) {
      result.totalPlayers = source.totalPlayers
    }

    if (source?.totalTables) {
      result.totalTables = source.totalTables
    }

    if (source?.totalTournaments) {
      result.totalTournaments = source.totalTournaments
    }

    this.fireDataEvent('update-total-players-count', result)
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentRoomRefreshResponse',
    processMethod: processRefreshedTourneyList
  }]
}
