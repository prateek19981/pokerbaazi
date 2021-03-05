import { LobbyConnector } from '../../connector'

function processUserOpenTableList(this: LobbyConnector, response: any) {
  const source = response.classObj
  const openTableList = []

  if (source.tableDetails) {
    source.tableDetails.forEach(table => {
      table.maxPlayers <= 8 && openTableList.push({
        id: this.getId('table', this.parseString(table.tableId)),
        roomId: this.parseInt(table.tableId),
        gameId: this.parseInt(table.gameId),
        tourneyId: this.parseInt(table.tournamentId),
        serverId: this.parseInt(table.serverId),
        lobbyId: this.parseInt(table.lobbyId),
        gameType: this.parseInt(table.gameType),
        serverUrl: this.parseString(table.serverURL)
      })
    })
  }

  return openTableList
}

async function getUserOpenTableList(this: LobbyConnector, gameType) {
  const session = this.getSession()
  try {
    const response: any = await this.emitAsync(
      'userPlayedTableRequest', {
        sessionId: session.SESSION_ID,
        userId: session.USER_ID,
        gameType: gameType,
      },
      [{
        triggerAction: 'CashGamePlayedTablesResponse',
        processMethod: processUserOpenTableList
      }, {
        triggerAction: 'OfcCashGamePlayedTablesResponse',
        processMethod: processUserOpenTableList,
      },
      {
        triggerAction: 'TournamentGamePlayedTablesResponse',
        processMethod: processUserOpenTableList,
        canFail: true,
        count: 6
      }
      ]
    )

    const openTables = []

    if (response['CashGamePlayedTablesResponse']) {
      openTables.push(...response['CashGamePlayedTablesResponse'])
    }

    if (response['OfcCashGamePlayedTablesResponse']) {
      openTables.push(...response['OfcCashGamePlayedTablesResponse'])
    }

    if (response['TournamentGamePlayedTablesResponse']) {
      response['TournamentGamePlayedTablesResponse'].forEach(tourneyResponse => {
        openTables.push(...tourneyResponse)
      })
    }

    return { success: true, openTables }
  } catch {
    return { success: false }
  }

}

export default {
  requestMethod: getUserOpenTableList,
  responseHandlers: [{
    triggerAction: 'CashGamePlayedTablesResponse',
    processMethod: processUserOpenTableList
  }, {
    triggerAction: 'OfcCashGamePlayedTablesResponse',
    processMethod: processUserOpenTableList
  }]
}
