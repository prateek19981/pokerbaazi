import { LobbyConnector } from '../../connector'

const cyrb53 = function(str, seed = 0) {
  let h1 = 0xdeadbeef ^ seed
  let h2 = 0x41c6ce57 ^ seed
  for (let i = 0, ch; i < str.length; i++) {
    ch = str.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return 4294967296 * (2097151 & h2) + (h1 >>> 0)
}

export const parseCashGameGroupListData = data => {
  const result = []
  const source = data.cashGameGroupingDetails
  for (const coinType of Object.keys(source)) {
    for (const gameId of Object.keys(source[coinType])) {
      for (const bigBlind of Object.keys(source[coinType][gameId])) {
        const id = 'card-' + cyrb53(`${coinType}-${gameId}-${bigBlind}`)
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
      const id = 'tourney-' + cyrb53(`${details.coinType}-${details.gameId}-${details.id}`)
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
        serverId: details.serverURL,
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
  const socket = await this.getSocket()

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

  try {
    const response = await socket.emitAsync('request', request)

    if (lobbyId === 1) {
      this.emit('cashGameGroupListResponse', parseCashGameGroupListData(response.classObj))
    } else if (lobbyId === 2) {
      this.emit('tourneyGroupListResponse', parseTourneyGroupListData(response.classObj))
    } else if (lobbyId === 10) this.emit('ofcGroupListResponse', response.classObj)
    else this.emit('freeTourneyGroupListResponse', response.classObj)
  } catch (err) {
    throw new Error('Error at getTableGroupList: ' + err)
  }
}

export default {
  requestMethod: getTableGroupList,
}
