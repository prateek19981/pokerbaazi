import { v4 as uuid } from 'uuid'

import { ZOOM_LOBBY_EVENT } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'

async function processJoinTable(this: SfsConnector, response) {
  const result = {
    table: null,
    error: null,
  }

  result.table = {
    roomId: response.tableName,
    serverAddress: response.serverAddress,
    uniquePlayerId: response.uniquePlayerId,
    previousTableName: response.previousTableName,
    startingPlayerChips: response.playerChips || 0,
    lobbyId: response.lobbyId || 11
  }
  this.fireLobbyDataEvent('go-to-table', result)
}

async function processJoinZoomGame(this: SfsConnector, response) {
  const result = {
    table: null,
    errorCode: null,
    message: null,
    isJoinSimilar: response.isJoinSimilar,
    prevUniquePlayerId: response.prevUniquePlayerId
  }
  if (response.isSuccess) {
    result.table = {
      roomId: String(response.uniquePlayerId),
      serverAddress: '',
      newGameEngine: true,
      gameId: response.miniGameTypeId,
      id: response.uniquePlayerId + uuid(),
      lobbyId: 11,
      uniquePlayerId: response.uniquePlayerId,
      zoomConfigId: response.zoomConfigId,
      isZoom: true,
      isDummy: true,
      startingPlayerChips: response.playerChips || 0,
      numberOfSeats: response.numberOfSeats,
      bigBlind: response.bigBlind
    }
  } else {
    result.errorCode = response.errorCode
    result.message = response.message
  }

  this.fireLobbyDataEvent('go-to-dummy-table', result)

  return result

}
interface JoinGameRequestParams{
  buyInAmount:number,
  roomName:string,
  reJoin:boolean,
  uniquePlayerId?:number,
  isJoinSimilar?:boolean,
  prevUniquePlayerId?:number
  bigBlind?: number
}
async function joinZoomGameRequest(this: SfsConnector, params:JoinGameRequestParams) {
  try {
    const data = {
      buyInAmount: params.buyInAmount,
      numOfTablesToJoin: 1,
      enableAutoTopup: false,
      id: params.uniquePlayerId ?? 0,
      rejoin: params.reJoin ?? false
    }
    const response: any = await this.emitAsync(
      ZOOM_LOBBY_EVENT.JOIN_GAME,
      data,
      params.roomName,
      [
        {
          triggerAction: ZOOM_LOBBY_EVENT.JOIN_GAME,
          processMethod: (response) =>
            processJoinZoomGame.call(this, {
              ...response,
              isJoinSimilar: params.isJoinSimilar,
              prevUniquePlayerId: params.prevUniquePlayerId,
              bigBlind: params.bigBlind
            }),
        },
      ],
      10000,
    )
    return response[ZOOM_LOBBY_EVENT.JOIN_GAME]
  } catch (err) {
    Logger.error(err)
    return { success: false }
  }
}

export default {
  requestMethod: joinZoomGameRequest,
  responseHandlers: [
    {
      triggerAction: ZOOM_LOBBY_EVENT.JOIN_TABLE,
      processMethod: processJoinTable,
    },
  ],
}
