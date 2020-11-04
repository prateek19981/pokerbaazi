import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

async function gameCheckAction(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'CheckRequest',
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
    }, 5000)

    this.once('lastUserTurnDetails', handleUserTurnDetails)
  })
}

export default {
  requestMethod: gameCheckAction,
  responseHandlers: [{
    triggerAction: 'UserButtonActionResponse:Check',
    mobxEventName: 'lastUserTurnDetails',
    processMethod: util.getUserActionDetails,
  }, {
    triggerAction: 'UserButtonActionResponse:Check',
    mobxEventName: 'stopSpinner',
    processMethod: null,
  }]
}
