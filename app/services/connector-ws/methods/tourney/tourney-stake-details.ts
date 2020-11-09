import { TourneyConnector } from '@services'

function processTourneyStakeDetails(this: TourneyConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    const data: any = {
      rebuyInCount: this.parseInt(response.rebuyCount),
      rebuyEndLevel: this.parseInt(response.rebuyEndLevel),
      addonAvailable: this.parseBool(response.addonAvailable),
      lateRegAvailable: this.parseBool(response.lateRegAvailabl),
      paidPlayers: this.parseInt(response.playersPerTable)
    }

    if (response.tournamentStakeLevel) {
      const tourneyStakeLevel: any = Object.values(response.tournamentStakeLevel)
      data.stakeDetails = tourneyStakeLevel.map(item => ({
        level: this.parseInt(item.level),
        levelPeriod: this.parseInt(item.levelPeriod),
        smallBlind: this.parseInt(item.smallBlind),
        bigBlind: this.parseInt(item.bigBlind),
        ante: this.parseInt(item.ante)
      }))
    }

    data.timestamp = this.parseInt(response.timestamp)
  }

  this.fireEvent('auto-tournament-stake-details', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentInfoResponse',
    processMethod: processTourneyStakeDetails
  }]
}
