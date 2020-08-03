import { TableConnector } from '../../connector'

async function tableTopUp(this: TableConnector, roomId, topUpAmount, gameType) {
  const request = {
    type: 'TopupRequest',
    classObj: {
      topupAmount: topUpAmount,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableTopUp: ', err)
    return err
  }
}

function tableTopUpResponseHandler(response) {
  if (!response) {
    return {
      addedChip: -1,
      currentTableAmount: -1,
      message: null,
    }
  }

  const res: any = {}
  res.addedChip = response.addedChip
  res.currentTableAmount = response.currentTableAmount
  res.message = response.message
  return res
}

export default {
  requestMethod: tableTopUp,
  triggerAction: 'TopupResponse',
  responseHandlers: [
    {
      processMethod: tableTopUpResponseHandler,
      mobxEventName: 'topUp',
    },
  ],
}
