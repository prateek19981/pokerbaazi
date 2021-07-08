import { TourneyConnector } from '@services'

function processTourneyStakeDetails(this: TourneyConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.rebuyInCount = this.parseInt(source.rebuyCount)
  result.rebuyEndLevel = this.parseInt(source.rebuyEndLevel)
  result.addonAvailable = this.parseBool(source.addonAvailable)
  result.lateRegAvailable = this.parseBool(source.lateRegAvailable)
  result.paidPlayers = this.parseInt(source.playersPerTable)
  result.isAddOnAvailable = this.parseBool(source.addonAvailable)
  result.minPlayers = this.parseInt(source.minPlayers)
  result.isSng = this.parseBool(source.sitAndGoTournament)

  if (source.tournamentStakeLevel) {
    const tourneyStakeLevel: any = Object.values(source.tournamentStakeLevel)
    result.stakeDetails = tourneyStakeLevel.map(item => ({
      level: this.parseInt(item.level),
      levelPeriod: this.parseInt(item.levelPeriod),
      smallBlind: this.parseInt(item.smallBlind),
      bigBlind: this.parseInt(item.bigBlind),
      ante: this.parseInt(item.ante)
    }))
  }

  result.timestamp = this.parseInt(source.timestamp)

  this.fireDataEvent('tourney-stake-details', result)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentInfoResponse',
    processMethod: processTourneyStakeDetails
  }]
}
