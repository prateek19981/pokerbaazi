import { TableConnector } from '../../connector'

function getSitOutDetails(this: TableConnector, response) {
  if (response && response.sitOutCheckBox) {
    return {
      sitOutMap: {
        sitOutAll: this.parseBool(response.sitOutCheckBox.sitOutAll),
        sitOutTourney: this.parseBool(response.sitOutCheckBox.sitOutTourney),
        sitOutNextHand: this.parseBool(response.sitOutCheckBox.sitOutNextHand),
        sitOutNextBB: this.parseBool(response.sitOutCheckBox.sitOutNextBB),
        sitOutCash: this.parseBool(response.sitOutCheckBox.sitOutCash)
      }
    }
  }

  return { sitOutMap: null }
}

function processSitOutDetails(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'auto' : 'game'
  this.emit(`${eventType}-sitOut-details`, getSitOutDetails.call(this, response))
}

async function userSitOut(this: TableConnector, sitOut, type) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'SitoutRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sitOut: sitOut,
      type: type,
      sessionId: session.SESSION_ID
    }, [{
      triggerAction: 'SitOutResponse',
      processMethod: processSitOutDetails.bind(false)
    }]
  )
}

export default {
  requestMethod: userSitOut,
  responseHandlers: [{
    triggerAction: 'SitOutResponse',
    processMethod: processSitOutDetails.bind(true)
  }]
}
