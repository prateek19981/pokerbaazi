import { LobbyConnector } from '../../connector'
import { hash } from '@utils'
import { getGameVariant } from '../../utils'

export function parseCashGameGroupListData(this: LobbyConnector, response) {
  const result = []
  if (response && response.cashGameGroupingDetails) {
    const source = response.cashGameGroupingDetails
    for (const coinType of Object.keys(source)) {
      for (const gameId of Object.keys(source[coinType])) {
        for (const bigBlind of Object.keys(source[coinType][gameId])) {
          const id = this.getId('card', `${coinType}-${gameId}-${bigBlind}`)
          const tableInfo = source[coinType][gameId][bigBlind]
          result.push({
            id,
            gameId: this.parseInt(gameId),
            coinType: this.parseInt(coinType),
            bigBlind: this.parseInt(bigBlind),
            smallBlind: this.parseInt(tableInfo.smallBlind),
            playersCount: this.parseInt(tableInfo.playersCount),
            minBuyIn: this.parseInt(tableInfo.minBuyIn),
            gameVariant: getGameVariant(this.parseString(gameId))
          })
        }
      }
    }

    result.sort((a, b) => this.parseInt(b.playersCount) - this.parseInt(a.playersCount))
  }

  return result
}

export function parseTourneyGroupListData(this: LobbyConnector, response) {
  const result = []

  if (response && response.tournamentGroupingDetails) {
    const source = response.tournamentGroupingDetails

    for (const tourneyList of Object.values(source)) {
      // @ts-ignore
      tourneyList.forEach(tourney => {
        result.push({
          id: this.getId('tourney', `${tourney.coinType}-${tourney.gameId}-${tourney.id}`),
          maxPlayers: this.parseInt(tourney.tournamentMaxPlayers),
          playerCount: this.parseInt(tourney.tournamentPlayerCount),
          roomId: this.parseInt(tourney.id),
          type: this.parseInt(tourney.subTabDetails),
          gameType: this.parseInt(tourney.gameType),
          buyIn: this.parseInt(tourney.buyIn),
          serverId: this.parseInt(tourney.serverId),
          lobbyId: this.parseInt(tourney.lobbyId),
          gameId: this.parseInt(tourney.gameId),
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

  return result
}

function processCashGameGroupListData(this: LobbyConnector, response) {
  this.fireEvent('lobby-cash-game-group-list-response', parseCashGameGroupListData.call(this, response.classObj))
}

function processTourneyGroupListData(this: LobbyConnector, response) {
  this.fireEvent('lobby-tourney-group-list-response', parseTourneyGroupListData.call(this, response.classObj))
}

function processOfcGroupListData(this: LobbyConnector, response) {
  this.fireEvent('lobby-ofc-group-list-response', response)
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
      userId: session.USER_ID
    }
  )
  if (lobbyId === 1) return parseCashGameGroupListData.call(this, response.classObj)
  else if (lobbyId === 2) return parseTourneyGroupListData.call(this, response.classObj)
  else if (lobbyId === 10) return processOfcGroupListData.call(this, response.classObj)
  return []
}

export default {
  requestMethod: getTableGroupList
}
