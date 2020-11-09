import { TableConnector } from '../../connector'

function getSitOutDetails(this: TableConnector, response) {
  const data: any = { sitOutMap: null, timestamp: 0 }

  if (response && response.sitOutCheckBox) {
    data.sitOutMap = {
      sitOutAll: this.parseBool(response.sitOutCheckBox.sitOutAll),
      sitOutTourney: this.parseBool(response.sitOutCheckBox.sitOutTourney),
      sitOutNextHand: this.parseBool(response.sitOutCheckBox.sitOutNextHand),
      sitOutNextBB: this.parseBool(response.sitOutCheckBox.sitOutNextBB),
      sitOutCash: this.parseBool(response.sitOutCheckBox.sitOutCash)
    }

    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function processSitOutDetails(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'table-auto' : 'table'
  this.fireEvent(`${eventType}-sitOut-details`, getSitOutDetails.call(this, response))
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
