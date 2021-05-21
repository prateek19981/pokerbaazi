import { TableConnector } from '@services'

function processTourneyStakeDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { gameTourneyStakeDetails: [], timestamp: 0 }

  result.paidPlayers = this.parseInt(source.playersPerTable)

  if (source.tournamentStakeLevel) {
    const tourneyStakeLevel: any = Object.values(source.tournamentStakeLevel)
    result.gameTourneyStakeDetails = tourneyStakeLevel.map(item => ({
      level: this.parseInt(item.level),
      levelPeriod: this.parseInt(item.levelPeriod),
      smallBlind: this.parseInt(item.smallBlind),
      bigBlind: this.parseInt(item.bigBlind),
      ante: this.parseInt(item.ante)
    }))
  }

  result.gameHandId = this.parseInt(source.playGroupId)
  result.timestamp = source.timestamp

  this.fireDataEvent('table-tourney-stake-details', result)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentInfoResponse',
    processMethod: processTourneyStakeDetails
  }]
}
