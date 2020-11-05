import { LobbyConnector } from '../../connector'
import { hash } from '@utils'

export const parseCashGameGroupListData = (data) => {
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

export function parseTourneyGroupListData(data) {
  const result = []
  const source = data.tournamentGroupingDetails
  for (const tournamentList of Object.values(source)) {
    // @ts-ignore
    tournamentList.forEach(details => {
      const id = 'tourney-' + hash(`${details.coinType}-${details.gameId}-${details.id}`)
      result.push({
        id,
        maxPlayers: details.tournamentMaxPlayers,
        name: details.tournamentName,
        playerCount: details.tournamentPlayerCount,
        winAmount: details.tournamentWinAmount,
        startTime: details.tournamentStartTime,
        featured: !!details.featured,
        roomId: details.id,
        type: details.subTabDetails,
        gameType: details.gameType,
        buyIn: details.buyIn,
        regStartTime: details.regStartTime,
        regEndTime: details.regEndTime,
        serverURL: details.serverURL,
        serverId: details.serverId,
        lobbyId: details.lobbyId,
        gameId: details.gameId,
        coinType: details.coinType,
        status: details.tournamentStatus,
        isRebuy: !!details.isRebuy,
        isAddon: !!details.isAddon,
        multiDay: details.multiDay,
        bpt: !!details.bpt,
        winTheButtons: !!details.winTheButton,
        timerTournament: !!details.timerTournament,
        parentTournamentId: details.parentTournamentId,
        tournamentId: details.id,
        bountyTournament: !!details.bountyTournament,
      })
    })
  }

  return result
}

async function getTableGroupList(this: LobbyConnector, lobbyId, gameType) {
  const session = this.getSession()

  const request = {
    type: 'TableRequest',
    classObj: {
      lobbyId: lobbyId,
      gameId: 0,
      gameType: gameType,
      sessionId: session.SESSION_ID,
      userId: session.USER_ID,
    },
  }

  const response = await this._socket.emitAsync('request', request)

  if (lobbyId === 1) {
    // this.emit('cashGameGroupListResponse', parseCashGameGroupListData(response.classObj))
    return parseCashGameGroupListData(response.classObj)
  } else if (lobbyId === 2) {
    // this.emit('tourneyGroupListResponse', parseTourneyGroupListData(response.classObj))
    return parseTourneyGroupListData(response.classObj)
  } else if (lobbyId === 10) this.emit('ofcGroupListResponse', response.classObj)
  return response.classObj
  // else this.emit('freeTourneyGroupListResponse', response.classObj)
}

export default {
  requestMethod: getTableGroupList,
}
