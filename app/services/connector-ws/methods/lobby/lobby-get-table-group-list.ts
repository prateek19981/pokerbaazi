import { LobbyConnector } from '../../connector'
import { hash } from '@utils'

export function parseCashGameGroupListData(this: LobbyConnector, data) {
  const result = []
  const source = (data && data.cashGameGroupingDetails) || {}
  for (const coinType of Object.keys(source)) {
    for (const gameId of Object.keys(source[coinType])) {
      for (const bigBlind of Object.keys(source[coinType][gameId])) {
        const id = 'card-' + hash(`${coinType}-${gameId}-${bigBlind}`)
        result.push({ id, ...source[coinType][gameId][bigBlind] })
      }
    }
  }

  return result.sort((a, b) => this.parseInt(b.playersCount) - this.parseInt(a.playersCount))
}

export function parseTourneyGroupListData(this: LobbyConnector, data) {
  const result = []
  const source = data.tournamentGroupingDetails
  for (const tournamentList of Object.values(source)) {
    // @ts-ignore
    tournamentList.forEach(details => {
      const id = 'tourney-' + hash(`${details.coinType}-${details.gameId}-${details.id}`)
      result.push({
        id,
        maxPlayers: this.parseInt(details.tournamentMaxPlayers),
        name: this.parseString(details.tournamentName),
        playerCount: this.parseInt(details.tournamentPlayerCount),
        winAmount: this.parseFloat(details.tournamentWinAmount),
        startTime: this.parseInt(details.tournamentStartTime),
        featured: !!details.featured,
        roomId: this.parseInt(details.id),
        type: [this.parseInt(details.subTabDetails)],
        gameType: this.parseInt(details.gameType),
        buyIn: this.parseInt(details.buyIn),
        regStartTime: this.parseInt(details.regStartTime),
        regEndTime: this.parseInt(details.regEndTime),
        serverUrl: this.parseString(details.serverURL),
        serverId: this.parseInt(details.serverId),
        lobbyId: this.parseInt(details.lobbyId),
        gameId: this.parseInt(details.gameId),
        coinType: this.parseInt(details.coinType),
        status: this.parseInt(details.tournamentStatus),
        isRebuy: !!details.isRebuy,
        isAddon: !!details.isAddon,
        multiDay: details.multiDay,
        bpt: !!details.bpt,
        winTheButtons: !!details.winTheButton,
        timerTournament: !!details.timerTournament,
        parentTournamentId: this.parseInt(details.parentTournamentId),
        tournamentId: this.parseInt(details.id),
        bountyTournament: !!details.bountyTournament,
      })
    })
  }

  return result
}

function processCashGameGroupListData(this: LobbyConnector, response) {
  this.emit('cashGameGroupListResponse', parseCashGameGroupListData.call(this, response.classObj))
}

function processTourneyGroupListData(this: LobbyConnector, response) {
  this.emit('tourneyGroupListResponse', parseTourneyGroupListData.call(this, response.classObj))
}

function processOfcGroupListData(this: LobbyConnector, response) {
  this.emit('ofcGroupListResponse', response.classObj)
}

// FIXME: Split this method into 3 separate methods!
async function getTableGroupList(this: LobbyConnector, lobbyId, gameType) {

  const session = this.getSession()

  const response: any = await this.emitAsync(
    'TableRequest', {
      lobbyId: lobbyId,
      gameId: 0,
      gameType: gameType,
      sessionId: session.SESSION_ID,
      userId: session.USER_ID,
    }
  )

  if (lobbyId === 1) processCashGameGroupListData.call(this, response)
  else if (lobbyId === 2) processTourneyGroupListData.call(this, response)
  else if (lobbyId === 10) processOfcGroupListData.call(this, response)

}

export default {
  requestMethod: getTableGroupList,
}
