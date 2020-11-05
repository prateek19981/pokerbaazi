import * as util from './utils'
import { RESPONSE_TIMEOUT, TableConnector } from '../../connector'

async function gameCallAction(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'CallRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  return new Promise((resolve, reject) => {
    this._socket.emitAsync('request', request).catch()

    let timeout = null

    const handleUserTurnDetails = (data: any) => {
      clearTimeout(timeout)
      resolve(data)
    }

    timeout = setTimeout(() => {
      this.off('lastUserTurnDetails', handleUserTurnDetails)

      reject(new Error('User turn details not received!'))
    }, RESPONSE_TIMEOUT)

    this.once('lastUserTurnDetails', handleUserTurnDetails)
  })

}

export default {
  requestMethod: gameCallAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Call',
    mobxEventName: 'potInfo',
    processMethod: util.getPotInfo,
  }, {
    triggerAction: 'UserButtonActionResponse:Call',
    mobxEventName: 'lastUserTurnDetails',
    processMethod: util.getUserActionDetails,
  }, {
    triggerAction: 'UserButtonActionResponse:Call',
    mobxEventName: 'stopSpinner',
    processMethod: null,
  }, {
    triggerAction: 'UserButtonActionResponse:Call',
    mobxEventName: 'betChips',
    processMethod: util.getBetChips,
  }]
}
