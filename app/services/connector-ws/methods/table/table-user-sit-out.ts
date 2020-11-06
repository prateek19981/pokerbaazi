import { TableConnector } from '../../connector'

function getSitOutDetails(response) {
  if (!response.sitOutCheckBox)
    return { sitOutMap: null }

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

function processSitOutDetails(this: TableConnector, response) {
  this.emit('sitOutDetails', getSitOutDetails(response))
}

async function userSitOut(this: TableConnector, roomId, sitOut, type, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'SitoutRequest', {
      sitOut: sitOut,
      type: type,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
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
