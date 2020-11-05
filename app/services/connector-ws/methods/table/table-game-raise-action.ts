import * as util from './utils'
import { RESPONSE_TIMEOUT, TableConnector } from '../../connector'

async function gameRaiseAction(this: TableConnector, roomId, betAmount, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'RaiseRequest',
    classObj: {
      betAmount: betAmount,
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
  requestMethod: gameRaiseAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Raise',
    mobxEventName: 'potInfo',
    processMethod: util.getPotInfo,
  }, {
    triggerAction: 'UserButtonActionResponse:Raise',
    mobxEventName: 'lastUserTurnDetails',
    processMethod: util.getUserActionDetails,
  }, {
    triggerAction: 'UserButtonActionResponse:Raise',
    mobxEventName: 'stopSpinner',
    processMethod: null,
  }, {
    triggerAction: 'UserButtonActionResponse:Raise',
    mobxEventName: 'betChips',
    processMethod: util.getBetChips,
  }]
}
