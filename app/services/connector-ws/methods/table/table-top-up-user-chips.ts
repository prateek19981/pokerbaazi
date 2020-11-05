import { RESPONSE_TIMEOUT, TableConnector } from '../../connector'

async function topUpUserChips(this: TableConnector, roomId, topUpAmount, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'TopupRequest',
    classObj: {
      topupAmount: topUpAmount,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  return new Promise((resolve, reject) => {
    this._socket.emitAsync('request', request).catch()

    let timeout = null

    const handleTopUpDetails = (data: any) => {
      clearTimeout(timeout)
      resolve(data)
    }

    timeout = setTimeout(() => {
      this.off('topUpDetails', handleTopUpDetails)

      reject(new Error('Top up details not received!'))
    }, RESPONSE_TIMEOUT)

    this.once('topUpDetails', handleTopUpDetails)
  })
}

function getTopUpDetails(response) {
  if (!response) return {}

  return {
    addedChips: response.addedChip,
    balance: response.balance,
    topUpMessage: response.message,
    seatId: Number(response.tableIndex),
  }
}

export default {
  requestMethod: topUpUserChips,
  responseHandlers: [{
    triggerAction: 'TopupResponse',
    mobxEventName: 'topUpDetails',
    processMethod: getTopUpDetails,
  }]
}
