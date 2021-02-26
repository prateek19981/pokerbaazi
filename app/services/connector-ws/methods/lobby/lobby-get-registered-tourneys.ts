import { LobbyConnector } from '@services'

function processGetRegisteredTourney(this: LobbyConnector, response: any, lobbyId: number) {
  const source = response.classObj
  const result = []

  if (source.regTournaments) {
    const data = source.regTournaments

    for (const id in data) {

      if (this.parseInt(id) === lobbyId) {
        data[id].forEach(tourney => {
          result.push({
            id: this.getId('tourney', `${tourney.coinType}-${tourney.gameId}-${tourney.id}`),
            // maxPlayers: this.parseInt(tourney.tournamentMaxPlayers),
            playerCount: this.parseInt(tourney.tournamentPlayerCount),
            // roomId: this.parseInt(tourney.id),
            type: tourney.subTabDetails.map(ele => parseInt(ele)), // Array containing to which tab what item to be displayed
            gameType: this.parseInt(tourney.gameType),
            buyIn: this.parseInt(tourney.buyIn) + this.parseInt(tourney.entryFee) + this.parseInt(tourney.bountyAmount) + this.parseInt(tourney.bountyEntryFee),
            serverId: this.parseInt(tourney.serverId),
            lobbyId: this.parseInt(tourney.lobbyId),
            // gameId: this.parseInt(tourney.gameId),
            coinType: this.parseInt(tourney.coinType),
            status: this.parseInt(tourney.tournamentStatus),
            multiDay: this.parseInt(tourney.multiDay),
            parentTournamentId: this.parseInt(tourney.parentTournamentId),
            tourneyId: this.parseInt(tourney.id),
            name: this.parseString(tourney.tournamentName),
            startTime: this.parseInt(tourney.tournamentStartTime),
            regStartTime: this.parseInt(tourney.regStartTime),
            regEndTime: this.parseInt(tourney.regEndTime),
            serverUrl: this.parseString(tourney.serverURL),
            featured: this.parseBool(tourney.featured),
            isRebuy: this.parseBool(tourney.isRebuy),
            isAddon: this.parseBool(tourney.isAddon),
            bpt: this.parseBool(tourney.bpt),
            winTheButtons: this.parseBool(tourney.winTheButton),
            timerTournament: this.parseBool(tourney.timerTournament),
            bountyTournament: this.parseBool(tourney.bountyTournament),
            winAmount: this.parseFloat(tourney.tournamentWinAmount)
          })
        })
      }
    }
  }

  return result
}

async function getRegisteredTourneys(this: LobbyConnector, lobbyId, gameType) {
  const session = this.getSession()

  const response: any = await this.emitAsync(
    'MyRegTournamentGroupingDetailsRequest', {
      gameType: gameType,
      lobbyId: lobbyId,
      sessionId: session.SESSION_ID,
      userId: session.USER_ID
    }
  )

  return processGetRegisteredTourney.call(this, response, lobbyId)
}

export default {
  requestMethod: getRegisteredTourneys
}
