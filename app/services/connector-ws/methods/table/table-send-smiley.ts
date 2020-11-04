import { RegularTableConnector } from '../../connector'

async function sendSmiley(this: RegularTableConnector, roomId, smileyId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'SmilyRequest',
    classObj: {
      smilyId: smileyId,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  return new Promise((resolve, reject) => {
    this._socket.emitAsync('request', request).catch()

    let timeout = null

    const handleShowSmileyDetails = (data: any) => {
      clearTimeout(timeout)
      resolve(data)
    }

    timeout = setTimeout(() => {
      this.off('showSmiley', handleShowSmileyDetails)

      reject(new Error('Smiley details not received!'))
    }, 5000)

    this.once('showSmiley', handleShowSmileyDetails)
  })
}

function getSmileyDetails(response) {
  if (!response) return { smileyId: -1, smileySeatId: -1 }

  return {
    smileyId: Number(response.smilyId),
    smileySeatId: response.tableIndex,
  }
}

export default {
  requestMethod: sendSmiley,
  responseHandlers: [{
    triggerAction: 'SmilyResponse',
    mobxEventName: 'showSmiley',
    processMethod: getSmileyDetails,
  }]
}
