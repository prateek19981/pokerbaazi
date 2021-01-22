import { TableConnector } from '@services'

function processBountyDetails(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj

  const bountyDetails = {
    earnedBountyAmount: this.parseFloat(source.bountyAmount),
    eliminatedUsersCount: this.parseInt(source.playerCount),
    isBounty: true
  }

  // this.fireDataEvent('table-bounty-earned-status', bountyDetails)

  // Bounty modal is hide manually
  this.fireAnimationEvent('table-tourney-bounty-show', bountyDetails)

}

export default {
  responseHandlers: [{
    triggerAction: 'BountyEliminatedResponse',
    processMethod: processBountyDetails
  }]
}
