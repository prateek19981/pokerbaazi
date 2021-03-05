import { TableConnector } from '../../connector'

function getSitOutDetails(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.sitOutCheckBox) {
    const data = source.sitOutCheckBox

    return {
      sitOutAll: this.parseBool(data.sitOutAll),
      sitOutTourney: this.parseBool(data.sitOutTourney),
      sitOutNextHand: this.parseBool(data.sitOutNextHand),
      sitOutNextBB: this.parseBool(data.sitOutNextBB),
      sitOutCash: this.parseBool(data.sitOutCash)
    }
  }

  return { }
}

function processSitOutDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const gameState = {
    sitOutNextHand: this.parseBool(source.sitOutCheckBox.sitOutNextHand),
    timestamp: source.timestamp
  }

  this.fireDataEvent('table-sitout-state-update', gameState)
}

async function userSitOut(this: TableConnector, sitOut, type) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'SitoutRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        sitOut: sitOut,
        type: type,
        sessionId: session.SESSION_ID,
      }, [{
        triggerAction: 'SitOutResponse',
        processMethod: processSitOutDetails,
      }],
    )
  } catch {
    // Handle Error
  }
}

export default {
  requestMethod: userSitOut,
  responseHandlers: [{
    triggerAction: 'SitOutResponse',
    processMethod: processSitOutDetails
  }]
}
