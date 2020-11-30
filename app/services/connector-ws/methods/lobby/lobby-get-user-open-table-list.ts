import { LobbyConnector } from '../../connector'

function processUserOpenTableList(this: LobbyConnector, response: any) {
  const source = response.classObj
  let openTableList = []

  if (source.tableDetails) {
    openTableList = source.tableDetails.map(table => ({
      id: this.getId('table', this.parseString(table.tableId)),
      roomId: this.parseInt(table.tableId),
      gameId: this.parseInt(table.gameId),
      tourneyId: this.parseInt(table.tournamentId),
      serverId: this.parseInt(table.serverId),
      lobbyId: this.parseInt(table.lobbyId),
      gameType: this.parseInt(table.gameType),
      serverUrl: this.parseString(table.serverURL)
    }))
  }

  return openTableList
}

async function getUserOpenTableList(this: LobbyConnector, gameType) {
  const session = this.getSession()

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
      // FIXME: Uncomment below responses and their correct triggerAction name once implemented at BE.
    //   {
    //   triggerAction: 'TourneyResponse1',
    //   processMethod: processUserOpenTableList,
    //   canFail: true
    // }, {
    //   triggerAction: 'TourneyResponse2',
    //   processMethod: processUserOpenTableList,
    //   canFail: true
    // }, {
    //   triggerAction: 'TourneyResponse3',
    //   processMethod: processUserOpenTableList,
    //   canFail: true
    // }, {
    //   triggerAction: 'TourneyResponse4',
    //   processMethod: processUserOpenTableList,
    //   canFail: true
    // }, {
    //   triggerAction: 'TourneyResponse5',
    //   processMethod: processUserOpenTableList,
    //   canFail: true
    // }, {
    //   triggerAction: 'TourneyResponse6',
    //   processMethod: processUserOpenTableList,
    //   canFail: true
    // }
    ]
  )

  const openTables = []

  if (response['CashGamePlayedTablesResponse']) openTables.push(...response['CashGamePlayedTablesResponse'])
  if (response['OfcCashGamePlayedTablesResponse']) openTables.push(...response['OfcCashGamePlayedTablesResponse'])

  return openTables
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
