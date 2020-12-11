import { TableConnector } from '@services'

function processBountyDetails(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj

  const bountyDetails: any = {
    gameBountyDetails: {
      earnedBountyAmount: this.parseFloat(source.bountyAmount),
      eliminatedUsersCount: this.parseInt(source.playerCount),
      isBounty: true
    },
    showBounty: true,
    timestamp: source.timestamp,
  }

  this.fireDataEvent('table-bounty-earned-status', bountyDetails)
}

export default {
  responseHandlers: [{
    triggerAction: 'BountyEliminatedResponse',
    processMethod: processBountyDetails
  }]
}
