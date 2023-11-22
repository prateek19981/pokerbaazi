import { v4 as uuid } from 'uuid'
import { LOBBY_EVENT } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger/index'

async function processJoinPrivateTable(this:SfsConnector, response) {
  const result = {
    table: null,
    error: null,
  }
  const uniquePlayerId = Date.now()

  if (response?.errorCode) {
    result.error = {
      errorCode: response.errorCode,
      errorMessage: response?.errorMsg
    }
    return result
  }

  result.table = {
    uniquePlayerId: response?.uniquePlayerId || uniquePlayerId,
    isSuccess: true,
    lobbyId: response?.roomProperties.lobbyId,
    isZoom: false,
    id: String(uniquePlayerId) + uuid(),
    roomId: response?.tableName,
    serverAddress: response?.serverAddress || '',
    newGameEngine: true,
    gameId: response?.roomProperties.miniGameTypeId || 1,
    numberOfSeats: response?.roomProperties.tableSize,
    coinTypeId: response?.roomProperties.coinTypeId,
    bigBlind: response?.roomProperties.bigBlind,
    buyInAmount: response?.roomProperties.minbuyin || 0,
  }
  this.fireLobbyDataEvent('go-to-table', result)
  return result
}
async function joinPrivateTable(this:SfsConnector, inviteCode) {
  try {
    const params = { inviteCode }
    const response: any = await this.emitAsync(
      LOBBY_EVENT.JOIN_PRIVATE_TABLE,
      params,
      null,
      [
        {
          triggerAction: LOBBY_EVENT.JOIN_PRIVATE_TABLE,
          processMethod: processJoinPrivateTable,
        },
      ],
      10000,
    )
    return response[LOBBY_EVENT.JOIN_PRIVATE_TABLE]
  } catch (err) {
    Logger.error(err)
  }
}

export default {
  requestMethod: joinPrivateTable,
  responseHandlers: [{
    triggerAction: LOBBY_EVENT.JOIN_PRIVATE_TABLE,
    processMethod: processJoinPrivateTable
  }]
}
