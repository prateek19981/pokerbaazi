import { TableConnector } from '../../connector'

async function getUserAddOnAvailability(this: TableConnector, roomId, tableIndex, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'AddonLoadRequest',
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
    console.error('Error at getUserAddOnAvailability: ', err)
    return err
  }
}

export default {
  requestMethod: getUserAddOnAvailability,
  triggerAction: 'addOnLoadResponse',
}
