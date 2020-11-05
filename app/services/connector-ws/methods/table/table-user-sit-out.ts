import { RESPONSE_TIMEOUT, TableConnector } from '../../connector'

async function userSitOut(this: TableConnector, roomId, sitOut, type, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'SitoutRequest',
    classObj: {
      sitOut: sitOut,
      type: type,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  return new Promise((resolve, reject) => {
    this._socket.emitAsync('request', request).catch()

    let timeout = null

    const handleSitOutDetails = (data: any) => {
      clearTimeout(timeout)
      resolve(data)
    }

    timeout = setTimeout(() => {
      this.off('sitOutDetails', handleSitOutDetails)

      reject(new Error('Sit out details not received!'))
    }, RESPONSE_TIMEOUT)

    this.once('sitOutDetails', handleSitOutDetails)
  })
}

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

export default {
  requestMethod: userSitOut,
  responseHandlers: [{
    triggerAction: 'SitOutResponse',
    mobxEventName: 'sitOutDetails',
    processMethod: getSitOutDetails,
  }]
}
