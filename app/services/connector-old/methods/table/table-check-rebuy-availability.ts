import { TableConnector } from '../../connector'

async function reBuyAvailability(this: TableConnector, roomId, gameType, tableIndex) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'RebuyLoadRequest',
    classObj: {
      tableIndex: tableIndex,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at reBuyAvailability: ', err)
    return err
  }
}

export default {
  requestMethod: reBuyAvailability,
  triggerAction: 'rebuyLoadResponse',
}
