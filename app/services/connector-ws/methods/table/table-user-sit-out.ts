import { TableConnector } from '../../connector'

function getSitOutDetails(response) {
  if (response.sitOutCheckBox) {
    return {
      sitOutMap: {
        sitOutAll: !!response.sitOutCheckBox.sitOutAll,
        sitOutTourney: !!response.sitOutCheckBox.sitOutTourney,
        sitOutNextHand: !!response.sitOutCheckBox.sitOutNextHand,
        sitOutNextBB: !!response.sitOutCheckBox.sitOutNextBB,
        sitOutCash: !!response.sitOutCheckBox.sitOutCash,
      },
    }
  }

  return { sitOutMap: null }
}

function processSitOutDetails(this: TableConnector, response) {
  this.emit('sitOutDetails', getSitOutDetails(response))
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
      processMethod: processSitOutDetails,
    }]
  )

  return true
}

export default {
  requestMethod: userSitOut,
  responseHandlers: [{
    triggerAction: 'SitOutResponse',
    processMethod: processSitOutDetails,
  }]
}
