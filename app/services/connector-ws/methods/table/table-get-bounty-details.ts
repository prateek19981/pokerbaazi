import { TableConnector } from '@services'

function processBountyDetails(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj

  const bountyDetails = {
    earnedBountyAmount: this.parseFloat(source.bountyAmount),
    eliminatedUsersCount: this.parseInt(source.playerCount),
    gameHandId: this.parseInt(source.playGroupId),
    isBounty: true,
    timestamp: null
  }

  // Animation event
  // Bounty modal is hide manually
  this.fireAnimationEvent('table-tourney-bounty-show', bountyDetails)
  this.fireAnimationEvent('table-deal-making-action-hide', {})
  this.fireAnimationEvent('table-deal-making-list-hide', {})

}

export default {
  responseHandlers: [{
    triggerAction: 'BountyEliminatedResponse',
    processMethod: processBountyDetails
  }]
}
