import { LobbyConnector } from '@services'

function processRefreshedTourneyList(this: LobbyConnector, response) {
  const source = response.classObj
  const result = {
    userTourneyList: [],
    timestamp: 0
  }

  if (source.roomRefreshList) {
    const data = source.roomRefreshList

    for (const value of Object.values(data)) {
      for (const tourneyId of Object.values(value)) {
        result.userTourneyList.push({
          playerCount: this.parseInt(tourneyId.tournamentPlayerCount),
          winAmount: this.parseFloat(tourneyId.tournamentWinAmount),
          status: this.parseInt(tourneyId.tournamentStatus),
          type: [this.parseInt(tourneyId.subTabDetails)],
          tourneyId: this.parseInt(tourneyId.id)
        })
      }
    }
  }

  result.timestamp = this.parseInt(source.timestamp)

  this.fireEvent('lobby-auto-refresh-tourney-list', result)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentRoomRefreshResponse',
    processMethod: processRefreshedTourneyList
  }]
}
