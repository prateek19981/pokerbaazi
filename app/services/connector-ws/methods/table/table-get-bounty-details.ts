import { TableConnector } from '@services'
import { WinnerPopupType } from '../../../../screens/poker-tables/poker-modals/poker-modal-winner-popup/poker-modal-winner-popup.types'

function processBountyDetails(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj

  const bountyDetails = {
    bounty: this.parseFloat(source.bountyAmount),
    participants: this.parseInt(source.playerCount),
    gameHandId: this.parseInt(source.playGroupId),
    winnerPopupType: WinnerPopupType.BOUNTY_WIN
  }

  // Animation event
  // Bounty modal is hide manually
  this.fireAnimationEvent('table-tournament-winner-popup-show', bountyDetails)
  // this.fireAnimationEvent('table-tourney-bounty-show', bountyDetails)
  this.fireAnimationEvent('table-deal-making-list-hide', {})

}

export default {
  responseHandlers: [{
    triggerAction: 'BountyEliminatedResponse',
    processMethod: processBountyDetails
  }]
}
