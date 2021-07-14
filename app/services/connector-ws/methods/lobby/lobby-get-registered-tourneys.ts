import { LobbyConnector } from '@services'

function processGetRegisteredTourney(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = { success: true, list: [] }

  if (source.regTournaments) {
    const data = source.regTournaments

    for (const id in data) {

      data[id].filter(tourney => this.parseInt(tourney.privateTournament) === 0)
        .forEach(tourney => {
          result.list.push({
            bountyTournament: this.parseBool(tourney.bountyTournament),
            bpt: this.parseBool(tourney.bpt),
            buyIn: this.parseInt(tourney.buyIn) + this.parseInt(tourney.entryFee) + this.parseInt(tourney.bountyAmount) + this.parseInt(tourney.bountyEntryFee),
            coinType: this.parseInt(tourney.coinType),
            featured: this.parseBool(tourney.featured),
            gameId: this.parseInt(tourney.gameId),
            gameType: this.parseInt(tourney.gameType),
            id: this.getId('tourney', `${tourney.coinType}-${tourney.gameId}-${tourney.id}`),
            isAddon: this.parseBool(tourney.isAddon),
            isRebuy: this.parseBool(tourney.isRebuy),
            isSatellite: this.parseBool(tourney.parentTournamentId) && !this.parseBool(tourney.multiDay),
            lobbyId: this.parseInt(tourney.lobbyId),
            isMultiDay: this.parseBool(tourney.multiDay),
            multiDayType: this.parseInt(tourney.multiDay),
            parentTournamentId: this.parseInt(tourney.parentTournamentId),
            playerCount: this.parseInt(tourney.tournamentPlayerCount),
            regEndTime: this.parseInt(tourney.regEndTime),
            regStartTime: this.parseInt(tourney.regStartTime),
            serverId: this.parseInt(tourney.serverId),
            serverUrl: this.parseString(tourney.serverURL),
            startTime: this.parseInt(tourney.tournamentStartTime),
            status: this.parseInt(tourney.tournamentStatus),
            timerTournament: this.parseBool(tourney.timerTournament),
            tourneyId: this.parseInt(tourney.id),
            tourneyName: this.parseString(tourney.tournamentName),
            type: tourney.subTabDetails.map(ele => parseInt(ele)), // Array containing to which tab what item to be displayed
            winAmount: this.parseFloat(tourney.tournamentWinAmount),
            winTheButtons: this.parseBool(tourney.winTheButton),
            isSng: this.parseBool(tourney.sitAndGo),
            maxPlayers: this.parseInt(tourney.maxPlayers),
            tourneyMaxPlayers: this.parseInt(tourney.tournamentMaxPlayers),
            remainingPlayersCount: this.parseInt(tourney.sitAndGoRemainingPlayersCount),
            isEntryTicket: this.parseBool(this.parseInt(tourney.coinType) === 8),
            firstRankPrize: this.parseInt(tourney.firstPrizeAmount),
            isPrizeTicket: this.parseBool(this.parseInt(tourney.prizeCoinType) === 8),
            prizeTicketsCount: this.parseInt(tourney.gtdTickets),
            blindIncrementInterval: this.parseInt(tourney.blindIncrementInterval),
            timerTournamentEndLevel: this.parseInt(tourney.timerTournamentEndLevel),
            tournamentMinPlayers: this.parseInt(tourney.tournamentMinPlayers),
            tournamentEndTime: this.parseInt(tourney.tournamentEndTime),
          })
        })
    }
  }

  result.list.sort((a, b) => {
    const statusOrder = [3, 0, 1, 9, 5, 6]
    return statusOrder.indexOf(a.status) > statusOrder.indexOf(b.status) ? 1 : -1
  })

  return result
}

async function getRegisteredTourneys(this: LobbyConnector, lobbyId, gameType) {
  const session = this.getSession()
  try {
    const response: any = await this.emitAsync(
      'MyRegTournamentGroupingDetailsRequest', {
        gameType: gameType,
        lobbyId: lobbyId,
        sessionId: session.SESSION_ID,
        userId: session.USER_ID
      }
    )
    return processGetRegisteredTourney.call(this, response)
  } catch {
    return { success: false }
  }
}

export default {
  requestMethod: getRegisteredTourneys
}
