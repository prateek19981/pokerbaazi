import { LobbyConnector } from '@services'

function processRefreshedTourneyList(this: LobbyConnector, response) {
  const data = {
    userTourneyList: [],
    timestamp: 0
  }

  if (response && response.roomRefreshList) {
    const source = response.roomRefreshList

    for (const value of Object.values(source)) {
      for (const tourneyId of Object.values(value)) {
        data.userTourneyList.push({
          playerCount: this.parseInt(tourneyId.tournamentPlayerCount),
          winAmount: this.parseFloat(tourneyId.tournamentWinAmount),
          status: this.parseInt(tourneyId.tournamentStatus),
          type: [this.parseInt(tourneyId.subTabDetails)],
          tourneyId: this.parseInt(tourneyId.id),
        })
      }
    }

    data.timestamp = this.parseInt(response.timestamp)
  }

  this.fireEvent('lobby-auto-refresh-tourney-list', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentRoomRefreshResponse',
    processMethod: processRefreshedTourneyList
  }]
}
