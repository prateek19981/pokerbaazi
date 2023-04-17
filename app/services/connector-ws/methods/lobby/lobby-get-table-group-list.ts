import { config } from '@config'
import { LobbyConnector } from '../../connector'

function parseCashGameGroupListData(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = { success: true, list: [] }

  const totalPlayersData = {
    totalPlayers: 0,
    totalTables: 0,
    totalTournaments: 0
  }
  let updateTotalPlayersData = false

  if (source?.totalPlayers) {
    updateTotalPlayersData = true
    totalPlayersData.totalPlayers = source.totalPlayers
  }

  if (source?.totalTables) {
    updateTotalPlayersData = true
    totalPlayersData.totalTables = source.totalTables
  }

  if (source?.totalTournaments) {
    updateTotalPlayersData = true
    totalPlayersData.totalTournaments = source.totalTournaments
  }

  if (updateTotalPlayersData) {
    this.fireDataEvent('update-total-players-count', totalPlayersData)
  }

  if (source.cashGameGroupingDetails) {
    const data = source.cashGameGroupingDetails
    for (const coinType of Object.keys(data)) {
      for (const gameId of Object.keys(data[coinType])) {
        for (const bigBlind of Object.keys(data[coinType][gameId])) {
          const tableInfo = data[coinType][gameId][bigBlind]
          const minBuyIn = this.parseInt(tableInfo.minBuyIn)
          const id = `old-cash-${coinType}-${gameId}-${bigBlind}-${minBuyIn}`

          const gameVariant = this.parseInt(coinType) === 1 ? 'cashGame' : 'practiceGame'

          result.list.push({
            id,
            gameId: this.parseInt(gameId),
            coinType: this.parseInt(coinType),
            bigBlind: this.parseFloat(bigBlind),
            smallBlind: this.parseFloat(tableInfo.smallBlind),
            playersCount: this.parseInt(tableInfo.playersCount),
            minBuyIn,
            // TODO - Please uncomment next line when api are updated by game server team
            // cashGameTags: this.parseInt(tableInfo.cashGameTags),
            listType: gameVariant
          })
        }
      }
    }

    result.list.sort((a, b) => this.parseInt(b.playersCount) - this.parseInt(a.playersCount))
  }
  return result
}

function parseTourneyGroupListData(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = { success: true, list: [] }

  const totalPlayersData = {
    totalPlayers: 0,
    totalTables: 0,
    totalTournaments: 0
  }
  let updateTotalPlayersData = false

  if (source?.totalPlayers) {
    updateTotalPlayersData = true
    totalPlayersData.totalPlayers = source.totalPlayers
  }

  if (source?.totalTables) {
    updateTotalPlayersData = true
    totalPlayersData.totalTables = source.totalTables
  }

  if (source?.totalTournaments) {
    updateTotalPlayersData = true
    totalPlayersData.totalTournaments = source.totalTournaments
  }

  if (updateTotalPlayersData) {
    this.fireDataEvent('update-total-players-count', totalPlayersData)
  }

  if (source.tournamentGroupingDetails) {
    const data = source.tournamentGroupingDetails
    Object.values(data).forEach((tourneyList: any[]) => {
      tourneyList.forEach(tourney => {
        if (!this.parseInt(tourney.privateTournament) && !tourney.excludePartnerIds?.includes(config.PARTNER_ID)) {
          result.list.push({
            id: this.getId('tourney', `${tourney.coinType}-${tourney.gameId}-${tourney.id}`),
            playerCount: this.parseInt(tourney.tournamentPlayerCount),
            type: tourney.subTabDetails.map(ele => parseInt(ele)), // Array containing to which tab what item to be displayed
            gameType: this.parseInt(tourney.gameType),
            buyIn: this.parseInt(tourney.buyIn) + this.parseInt(tourney.entryFee) + this.parseInt(tourney.bountyAmount) + this.parseInt(tourney.bountyEntryFee),
            serverId: this.parseInt(tourney.serverId),
            lobbyId: this.parseInt(tourney.lobbyId),
            gameId: this.parseInt(tourney.gameId),
            coinType: this.parseInt(tourney.coinType),
            status: this.parseInt(tourney.tournamentStatus),
            isMultiDay: this.parseBool(tourney.multiDay),
            multiDayType: this.parseInt(tourney.multiDay),
            parentTournamentId: this.parseInt(tourney.parentTournamentId),
            tourneyId: this.parseInt(tourney.id),
            tourneyName: this.parseString(tourney.tournamentName),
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
            winAmount: this.parseFloat(tourney.tournamentWinAmount),
            isSatellite: this.parseBool(tourney.parentTournamentId) && !this.parseBool(tourney.multiDay),
            isEntryTicket: this.parseBool(this.parseInt(tourney.coinType) === 8),
            firstRankPrize: this.parseInt(tourney.firstPrizeAmount),
            isPrizeTicket: this.parseBool(this.parseInt(tourney.prizeCoinType) === 8),
            prizeTicketsCount: this.parseInt(this.parseInt(tourney.gtdTickets)),
            completionTime: this.parseInt(tourney.approximateRuntime),
            lateRegEndTime: this.parseInt(tourney.lateRegistrationEndTime),
            tourneyShortName: this.parseString(tourney.lobbyName),
          })
        }
      })
    })
  }

  return result
}

function parseSitAndGoGroupListData(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = { success: true, list: [] }

  const totalPlayersData = {
    totalPlayers: 0,
    totalTables: 0,
    totalTournaments: 0
  }
  let updateTotalPlayersData = false

  if (source?.totalPlayers) {
    updateTotalPlayersData = true
    totalPlayersData.totalPlayers = source.totalPlayers
  }

  if (source?.totalTables) {
    updateTotalPlayersData = true
    totalPlayersData.totalTables = source.totalTables
  }

  if (source?.totalTournaments) {
    updateTotalPlayersData = true
    totalPlayersData.totalTournaments = source.totalTournaments
  }

  if (updateTotalPlayersData) {
    this.fireDataEvent('update-total-players-count', totalPlayersData)
  }

  if (source.tournamentGroupingDetails) {
    const data = source.lobbyDetailsMap
    for (const tourneyList of Object.values(data)) {
      tourneyList['filter'](tourney => this.parseInt(tourney.privateTournament) === 0)
        ['forEach'](tourney => {
          result.list.push({
            id: this.getId('sng', `${tourney.coinType}-${tourney.gameId}-${tourney.id}`),
            maxPlayers: this.parseInt(tourney.maxPlayers),
            tourneyMaxPlayers: this.parseInt(tourney.tournamentMaxPlayers),
            remainingPlayersCount: this.parseInt(tourney.sitAndGoRemainingPlayersCount),
            playerCount: this.parseInt(tourney.tournamentPlayerCount),
            type: tourney.subTabDetails.map(ele => parseInt(ele)), // Array containing to which tab what item to be displayed
            gameType: this.parseInt(tourney.gameType),
            buyIn:
              this.parseInt(tourney.buyIn) +
              this.parseInt(tourney.entryFee) +
              this.parseInt(tourney.bountyAmount) +
              this.parseInt(tourney.bountyEntryFee),
            serverId: this.parseInt(tourney.serverId),
            lobbyId: this.parseInt(tourney.lobbyId),
            gameId: this.parseInt(tourney.gameId),
            coinType: this.parseInt(tourney.coinType),
            status: this.parseInt(tourney.tournamentStatus),
            isMultiDay: this.parseBool(tourney.multiDay),
            multiDayType: this.parseInt(tourney.multiDay),
            parentTournamentId: this.parseInt(tourney.parentTournamentId),
            tourneyId: this.parseInt(tourney.id),
            tourneyName: this.parseString(tourney.tournamentName),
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
            winAmount: this.parseFloat(tourney.tournamentWinAmount),
            isSatellite: this.parseBool(tourney.parentTournamentId) && !this.parseBool(tourney.multiDay),
            isEntryTicket: this.parseBool(this.parseInt(tourney.coinType) === 8),
            firstRankPrize: this.parseInt(tourney.firstPrizeAmount),
            isPrizeTicket: this.parseBool(this.parseInt(tourney.prizeCoinType) === 8),
            prizeTicketsCount: this.parseInt(tourney.gtdTickets),
            blindIncrementInterval: this.parseInt(tourney.blindIncrementInterval),
            timerTournamentEndLevel: this.parseInt(tourney.timerTournamentEndLevel),
            tournamentMinPlayers: this.parseInt(tourney.tournamentMinPlayers),
            tournamentEndTime: this.parseInt(tourney.tournamentEndTime),
            completionTime: this.parseInt(tourney.approximateRuntime),
            lateRegEndTime: this.parseInt(tourney.lateRegistrationEndTime),
            tourneyShortName: this.parseString(tourney.lobbyName),
          })
        })
    }
  }

  result.list.sort((a, b) => {
    if (a.status === b.status) {
      if (a.featured && a.playerCount > 0) {
        return -1
      } else if (b.featured && b.playerCount > 0) {
        return 1
      }

      if ([0, 1].includes(+b.status)) {
        const remainingPlayersCountA = a.playerCount - a.tournamentMinPlayers
        const remainingPlayersCountB = b.playerCount - b.tournamentMinPlayers

        const subscribeRatioA = a.playerCount / a.tournamentMinPlayers
        const subscribeRatioB = b.playerCount / b.tournamentMinPlayers

        let sortOrder = remainingPlayersCountA > remainingPlayersCountB ? -1 : 1

        if (remainingPlayersCountA === remainingPlayersCountB) {
          sortOrder = a.buyIn > b.buyIn ? 1 : -1
          if (b.isEntryTicket || a.isEntryTicket) {
            sortOrder = a.isEntryTicket ? 1 : -1
          }
        }

        if (+subscribeRatioB > 0 && +subscribeRatioA === 0) {
          sortOrder = 1
        } else if (+subscribeRatioA > 0 && +subscribeRatioB === 0) {
          sortOrder = -1
        } else if (+subscribeRatioA > 0 && +subscribeRatioB > 0) {
          sortOrder = subscribeRatioA > subscribeRatioB ? -1 : 1
        }

        return sortOrder
      } else if (+b.status === 5) {
        return a.tournamentEndTime - b.tournamentEndTime ? -1 : 0
      }
      return a.startTime - b.startTime ? -1 : 0
    } else {
      return -1
    }
  })
  return result
}

function parseFreeRollTourneyGroupListData(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = { success: true, list: [] }

  const totalPlayersData = {
    totalPlayers: 0,
    totalTables: 0,
    totalTournaments: 0
  }
  let updateTotalPlayersData = false

  if (source?.totalPlayers) {
    updateTotalPlayersData = true
    totalPlayersData.totalPlayers = source.totalPlayers
  }

  if (source?.totalTables) {
    updateTotalPlayersData = true
    totalPlayersData.totalTables = source.totalTables
  }

  if (source?.totalTournaments) {
    updateTotalPlayersData = true
    totalPlayersData.totalTournaments = source.totalTournaments
  }

  if (updateTotalPlayersData) {
    this.fireDataEvent('update-total-players-count', totalPlayersData)
  }

  if (source.freerollGroupingDetails) {
    const data = source.freerollGroupingDetails

    Object.values(data).forEach((tourneyList: any[]) => {
      tourneyList.filter(tourney => this.parseInt(tourney.privateTournament) === 0 && !tourney.excludePartnerIds?.includes(config.PARTNER_ID)).forEach(tourney => {
        result.list.push({
          id: this.getId('tourney', `${tourney.coinType}-${tourney.gameId}-${tourney.id}`),
          maxPlayers: this.parseInt(tourney.maxPlayers),
          playerCount: this.parseInt(tourney.tournamentPlayerCount),
          roomId: this.parseInt(tourney.id),
          type: [this.parseInt(tourney.subTabDetails[0])],
          gameType: this.parseInt(tourney.gameType),
          buyIn: this.parseInt(tourney.buyIn),
          serverId: this.parseInt(tourney.serverId),
          lobbyId: this.parseInt(tourney.lobbyId),
          gameId: this.parseInt(tourney.gameId),
          coinType: this.parseInt(tourney.coinType),
          status: this.parseInt(tourney.tournamentStatus),
          isMultiDay: this.parseBool(tourney.multiDay),
          multiDayType: this.parseInt(tourney.multiDay),
          parentTournamentId: this.parseInt(tourney.parentTournamentId),
          tourneyId: this.parseInt(tourney.id),
          tourneyName: this.parseString(tourney.tournamentName),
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
          winAmount: this.parseFloat(tourney.tournamentWinAmount),
          isSatellite: this.parseBool(tourney.parentTournamentId) && !this.parseBool(tourney.multiDay),
          isEntryTicket: this.parseBool(this.parseInt(tourney.coinType) === 8),
          firstRankPrize: this.parseInt(tourney.firstPrizeAmount),
          isPrizeTicket: this.parseBool(this.parseInt(tourney.prizeCoinType) === 8),
          prizeTicketsCount: this.parseInt(this.parseInt(tourney.gtdTickets)),
          completionTime: this.parseInt(tourney.approximateRuntime),
          lateRegEndTime: this.parseInt(tourney.lateRegistrationEndTime),
          tourneyShortName: this.parseString(tourney.lobbyName),
        })
      })
    })
  }
  return result
}

async function getTableGroupList(this: LobbyConnector, lobbyId, gameType) {

  const session = this.getSession()

  try {
    const response: any = await this.emitAsync(
      'TableRequest', {
        lobbyId,
        gameId: 0,
        gameType,
        sessionId: session.SESSION_ID,
        userId: session.USER_ID
      }
    )
    if (lobbyId === 1) return parseCashGameGroupListData.call(this, response)
    else if (lobbyId === 2) return parseTourneyGroupListData.call(this, response)
    else if (lobbyId === 9) return parseFreeRollTourneyGroupListData.call(this, response)
    else if (lobbyId === 3) return parseSitAndGoGroupListData.call(this, response)
    // else if (lobbyId === 10) return processOfcGroupListData.call(this, response)
  } catch (error) {
    return { success: false }
  }
}

export default {
  requestMethod: getTableGroupList
}
