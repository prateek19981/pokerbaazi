import { LobbyConnector } from '../../connector'
import { hash } from '@utils'

export function parseCashGameGroupListData(data) {
  const result = []
  const source = data.cashGameGroupingDetails
  for (const coinType of Object.keys(source)) {
    for (const gameId of Object.keys(source[coinType])) {
      for (const bigBlind of Object.keys(source[coinType][gameId])) {
        const id = 'card-' + hash(`${coinType}-${gameId}-${bigBlind}`)
        result.push({ id, ...source[coinType][gameId][bigBlind] })
      }
    }
  }

  return result.sort((a, b) => b.playersCount - a.playersCount)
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
        startTime: this.parseString(details.tournamentStartTime),
        featured: !!details.featured,
        roomId: this.parseInt(details.id),
        type: this.parseInt(details.subTabDetails),
        gameType: this.parseInt(details.gameType),
        buyIn: this.parseInt(details.buyIn),
        regStartTime: this.parseString(details.regStartTime),
        regEndTime: this.parseString(details.regEndTime),
        serverURL: this.parseString(details.serverURL),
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

async function getTableGroupList(this: LobbyConnector, lobbyId, gameType) {
  const session = this.getSession()

  const response = await this._socket.emitAsync(
    'TableRequest', {
      lobbyId: lobbyId,
      gameId: 0,
      gameType: gameType,
      sessionId: session.SESSION_ID,
      userId: session.USER_ID,
    }
  )

  if (lobbyId === 1) {
    // this.emit('cashGameGroupListResponse', parseCashGameGroupListData(response.classObj))
    // return parseCashGameGroupListData(response.classObj)
  } else if (lobbyId === 2) {
    // this.emit('tourneyGroupListResponse', parseTourneyGroupListData(response.classObj))
    // return parseTourneyGroupListData(response.classObj)
  } else if (lobbyId === 10) this.emit('ofcGroupListResponse', response.classObj)
  // return response.classObj
  // else this.emit('freeTourneyGroupListResponse', response.classObj)
}

export default {
  requestMethod: getTableGroupList,
}
