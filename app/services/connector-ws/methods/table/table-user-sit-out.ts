import { TableConnector } from '../../connector'

function getSitOutDetails(this: TableConnector, response) {
  if (response && response.sitOutCheckBox) {
    return {
      sitOutAll: this.parseBool(response.sitOutCheckBox.sitOutAll),
      sitOutTourney: this.parseBool(response.sitOutCheckBox.sitOutTourney),
      sitOutNextHand: this.parseBool(response.sitOutCheckBox.sitOutNextHand),
      sitOutNextBB: this.parseBool(response.sitOutCheckBox.sitOutNextBB),
      sitOutCash: this.parseBool(response.sitOutCheckBox.sitOutCash)
    }
  }

  return {}
}

function processSitOutDetails(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.sitOutoptions = getSitOutDetails.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-sitOut-details', getSitOutDetails.call(this, response))
}

function processAutoSitOutDetails(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.sitOutoptions = getSitOutDetails.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-auto-sitOut-details', getSitOutDetails.call(this, response))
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
      processMethod: processSitOutDetails
    }]
  )
}

export default {
  requestMethod: userSitOut,
  responseHandlers: [{
    triggerAction: 'SitOutResponse',
    processMethod: processAutoSitOutDetails
  }]
}
