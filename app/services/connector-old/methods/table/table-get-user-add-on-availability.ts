import { TableConnector } from '../../connector'

async function getUserAddOnAvailability(this: TableConnector, roomId, tableIndex, gameType) {
  const request = {
    type: 'AddonLoadRequest',
    classObj: {
      tableIndex: tableIndex,
      roomId: roomId,
      sessionId: this.lobbyConnector._session.SESSION_ID,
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
