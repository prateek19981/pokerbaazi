import { TableConnector } from '../../connector'

async function tableQuit(this: TableConnector, roomId, gameType) {
  const request = {
    type: 'QuitTableRequest',
    classObj: {
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
    this.emit('quitTable', { isSuccess: true })
  } catch (err) {
    console.error('Error at tableQuit: ', err)
    return err
  }
}

export default {
  requestMethod: tableQuit,
  triggerAction: 'quitTableResponse',
}
