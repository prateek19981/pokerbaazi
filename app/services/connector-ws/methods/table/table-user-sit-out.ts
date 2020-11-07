import { TableConnector } from '../../connector'

function getSitOutDetails(this: TableConnector, response) {
  const data: any = { sitOutMap: null, timestamp: 0 }

  if (response && response.sitOutCheckBox) {
    data.sitOutMap = {
      sitOutAll: !!response.sitOutCheckBox.sitOutAll,
      sitOutTourney: !!response.sitOutCheckBox.sitOutTourney,
      sitOutNextHand: !!response.sitOutCheckBox.sitOutNextHand,
      sitOutNextBB: !!response.sitOutCheckBox.sitOutNextBB,
      sitOutCash: !!response.sitOutCheckBox.sitOutCash,
    }
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function processSitOutDetails(this: TableConnector, response) {
  this.emit('sitOutDetails', getSitOutDetails.call(this, response))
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
}

export default {
  requestMethod: userSitOut,
  responseHandlers: [{
    triggerAction: 'SitOutResponse',
    processMethod: processSitOutDetails,
  }]
}
